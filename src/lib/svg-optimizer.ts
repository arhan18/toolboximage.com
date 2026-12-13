export interface SvgOptimizeOptions {
  removeComments?: boolean;
  removeMetadata?: boolean;
  minifyWhitespace?: boolean;
  precision?: number; // default 2
}

export interface SvgOptimizeResult {
  data: string;
  originalBytes: number;
  optimizedBytes: number;
  savedBytes: number;
  savedPercent: number;
}

const DEFAULT_PRECISION = 2;

const NUMERIC_ATTRIBUTES = [
  "d",
  "points",
  "viewBox",
  "x",
  "y",
  "width",
  "height",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
] as const;

function resolvePrecision(precision: number | undefined): number {
  if (precision === undefined || !Number.isFinite(precision)) {
    return DEFAULT_PRECISION;
  }
  const floored = Math.floor(precision);
  if (floored < 0) {
    return 0;
  }
  if (floored > 20) {
    return 20;
  }
  return floored;
}

function byteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

function stripProlog(svg: string): string {
  return svg
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<!DOCTYPE[\s\S]*?>/gi, "");
}

function stripComments(svg: string): string {
  return svg.replace(/<!--[\s\S]*?-->/g, "");
}

function stripMetadata(svg: string): string {
  return svg
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, "")
    .replace(/xmlns:inkscape="[^"]*"/g, "")
    .replace(/xmlns:sodipodi="[^"]*"/g, "")
    .replace(/inkscape:[a-zA-Z0-9_-]+="[^"]*"/g, "")
    .replace(/sodipodi:[a-zA-Z0-9_-]+="[^"]*"/g, "")
    .replace(/<(?:sodipodi|inkscape):[a-zA-Z0-9_-]+(?:\s[^>]*)?\/>/gi, "")
    .replace(/<(?:sodipodi|inkscape):[a-zA-Z0-9_-]+(?:\s[^>]*)?>[\s\S]*?<\/(?:sodipodi|inkscape):[a-zA-Z0-9_-]+>/gi, "");
}

function stripEmptyContainers(svg: string): string {
  return svg
    .replace(/<g\s*>\s*<\/g>/g, "")
    .replace(/<defs\s*>\s*<\/defs>/g, "");
}

function roundNumericAttributes(svg: string, precision: number): string {
  const attributePattern = new RegExp(
    `(\\s)(${NUMERIC_ATTRIBUTES.join("|")})="([^"]*)"`,
    "g",
  );
  const decimalPattern = new RegExp(`-?\\d+\\.\\d{${precision + 1},}`, "g");

  return svg.replace(
    attributePattern,
    (_match, space: string, name: string, value: string) => {
      const rounded = value.replace(decimalPattern, (num) => {
        const parsed = Number(num);
        if (!Number.isFinite(parsed)) {
          return num;
        }
        return String(Number(parsed.toFixed(precision)));
      });
      return `${space}${name}="${rounded}"`;
    },
  );
}

function minify(svg: string): string {
  return svg
    .replace(/<[^>]*>/g, (tag) => tag.replace(/\s+/g, " "))
    .replace(/>\s+</g, "><")
    .trim();
}

export function optimizeSvg(
  svg: string,
  opts?: SvgOptimizeOptions,
): SvgOptimizeResult {
  const removeCommentsOption = opts?.removeComments ?? true;
  const removeMetadataOption = opts?.removeMetadata ?? true;
  const minifyWhitespaceOption = opts?.minifyWhitespace ?? true;
  const precision = resolvePrecision(opts?.precision);

  const originalBytes = byteLength(svg);

  let data = stripProlog(svg);

  if (removeCommentsOption) {
    data = stripComments(data);
  }

  if (removeMetadataOption) {
    data = stripMetadata(data);
  }

  data = stripEmptyContainers(data);
  data = roundNumericAttributes(data, precision);

  if (minifyWhitespaceOption) {
    data = minify(data);
  }

  const optimizedBytes = byteLength(data);
  const savedBytes = Math.max(0, originalBytes - optimizedBytes);
  const savedPercent =
    originalBytes > 0 ? Math.round((savedBytes / originalBytes) * 100) : 0;

  return {
    data,
    originalBytes,
    optimizedBytes,
    savedBytes,
    savedPercent,
  };
}
