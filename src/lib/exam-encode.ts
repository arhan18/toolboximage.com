export interface CropRect { sx: number; sy: number; sw: number; sh: number }

export interface EncodeResult {
  blob: Blob;
  bytes: number;
  quality: number;
  padded: boolean;
  withinRange: boolean;
  reason?: 'too-large' | 'encode-failed';
}

/** Draw the crop rectangle of `img` scaled to outW x outH on a white background. */
export function drawCropToCanvas(
  img: CanvasImageSource,
  crop: CropRect,
  outW: number,
  outH: number,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;

  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Canvas 2D context unavailable');
  }

  context.fillStyle = '#FFFFFF';
  context.fillRect(0, 0, outW, outH);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(img, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, outW, outH);

  return canvas;
}

function toJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      resolve(blob?.type === 'image/jpeg' ? blob : null);
    }, 'image/jpeg', quality);
  });
}

function encodeFailed(quality: number): EncodeResult {
  return {
    blob: new Blob([], { type: 'image/jpeg' }),
    bytes: 0,
    quality,
    padded: false,
    withinRange: false,
    reason: 'encode-failed',
  };
}

export function setJpegDpi(src: Uint8Array, dpi: number): Uint8Array {
  const copy = new Uint8Array(src);

  if (copy[0] !== 0xff || copy[1] !== 0xd8) {
    return copy;
  }

  const dpiHi = (dpi >> 8) & 0xff;
  const dpiLo = dpi & 0xff;

  if (
    copy[2] === 0xff
    && copy[3] === 0xe0
    && copy[6] === 0x4a
    && copy[7] === 0x46
    && copy[8] === 0x49
    && copy[9] === 0x46
    && copy[10] === 0x00
  ) {
    copy[13] = 1;
    copy[14] = dpiHi;
    copy[15] = dpiLo;
    copy[16] = dpiHi;
    copy[17] = dpiLo;
    return copy;
  }

  const segment = new Uint8Array([
    0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00,
    0x01, 0x01, 0x01, dpiHi, dpiLo, dpiHi, dpiLo, 0x00, 0x00,
  ]);
  const out = new Uint8Array(copy.length + segment.length);
  out.set(copy.subarray(0, 2), 0);
  out.set(segment, 2);
  out.set(copy.subarray(2), 2 + segment.length);
  return out;
}

export function padJpeg(src: Uint8Array, needed: number): Uint8Array {
  const paddingBytes = Math.max(needed, 4);
  const segmentCount = Math.ceil(paddingBytes / 65537);
  const out = new Uint8Array(src.length + paddingBytes);
  const insertAt = src[2] === 0xff && src[3] === 0xe0
    ? 2 + 2 + ((src[4] << 8) | src[5])
    : 2;

  out.set(src.subarray(0, insertAt), 0);
  let sourceOffset = insertAt;
  let outputOffset = insertAt;
  let remaining = paddingBytes;

  for (let index = 0; index < segmentCount; index += 1) {
    // Reserve four marker and length bytes for every remaining segment.
    const segmentBytes = Math.min(65537, remaining - 4 * (segmentCount - index - 1));
    const payloadLength = segmentBytes - 4;
    const length = payloadLength + 2;

    out[outputOffset] = 0xff;
    out[outputOffset + 1] = 0xfe;
    out[outputOffset + 2] = (length >> 8) & 0xff;
    out[outputOffset + 3] = length & 0xff;
    out.fill(0x20, outputOffset + 4, outputOffset + segmentBytes);

    outputOffset += segmentBytes;
    remaining -= segmentBytes;
  }

  // Keep the original JPEG markers and image data after the inserted comments.
  out.set(src.subarray(sourceOffset), outputOffset);
  return out;
}

/** Encode canvas as JPEG with the highest quality whose size is <= maxBytes. If the best result is smaller than minBytes, add JPEG comment padding so it reaches minBytes. */
export async function encodeJpegInRange(
  canvas: HTMLCanvasElement,
  minBytes: number,
  maxBytes: number,
  dpi?: number,
): Promise<EncodeResult> {
  const limit = dpi ? maxBytes - 18 : maxBytes;
  const firstBlob = await toJpeg(canvas, 1);
  if (!firstBlob) {
    return encodeFailed(1);
  }

  let best: { blob: Blob; quality: number } | null = null;

  if (firstBlob.size <= limit) {
    best = { blob: firstBlob, quality: 1 };
  } else {
    let lo = 0.05;
    let hi = 1;

    for (let iteration = 0; iteration < 10; iteration += 1) {
      const quality = (lo + hi) / 2;
      const blob = await toJpeg(canvas, quality);

      if (blob && blob.size <= limit) {
        best = { blob, quality };
        lo = quality;
      } else {
        hi = quality;
      }
    }
  }

  if (!best) {
    const blob = await toJpeg(canvas, 0.05);
    if (!blob) {
      return encodeFailed(0.05);
    }

    if (blob.size > limit) {
      const src = new Uint8Array(await blob.arrayBuffer());
      const out = dpi !== undefined ? setJpegDpi(src, dpi) : src;
      const resultBlob = new Blob([out as BlobPart], { type: 'image/jpeg' });
      return {
        blob: resultBlob,
        bytes: resultBlob.size,
        quality: 0.05,
        padded: false,
        withinRange: resultBlob.size >= minBytes && resultBlob.size <= maxBytes,
        reason: 'too-large',
      };
    }

    best = { blob, quality: 0.05 };
  }

  let blob = best.blob;
  let padded = false;

  if (dpi !== undefined || blob.size < minBytes) {
    const src = new Uint8Array(await blob.arrayBuffer());
    const withDpi = dpi !== undefined ? setJpegDpi(src, dpi) : src;

    if (withDpi.length < minBytes) {
      const out = padJpeg(withDpi, minBytes - withDpi.length);
      blob = new Blob([out as BlobPart], { type: 'image/jpeg' });
      padded = true;
    } else if (dpi !== undefined) {
      blob = new Blob([withDpi as BlobPart], { type: 'image/jpeg' });
    }
  }

  return {
    blob,
    bytes: blob.size,
    quality: best.quality,
    padded,
    withinRange: blob.size >= minBytes && blob.size <= maxBytes,
  };
}
