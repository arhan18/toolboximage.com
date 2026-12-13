import { describe, expect, it } from "vitest";

import { optimizeSvg } from "./svg-optimizer";

const EDITOR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" viewBox="0 0 24 24" width="24" height="24">
  <metadata>Created with an editor</metadata>
  <sodipodi:namedview pagecolor="#ffffff" />
  <title>Close icon</title>
  <g inkscape:label="Layer 1" inkscape:groupmode="layer">
    <path d="M4 4 L20 20" stroke="currentColor" stroke-width="2" fill="none" />
  </g>
</svg>`;

describe("optimizeSvg", () => {
  it("preserves the viewBox and path geometry", () => {
    const result = optimizeSvg(EDITOR_SVG);

    expect(result.data).toContain('viewBox="0 0 24 24"');
    expect(result.data).toContain('d="M4 4 L20 20"');
    expect(result.data).toContain('stroke="currentColor"');
    expect(result.data).toContain('stroke-width="2"');
  });

  it("preserves geometry while removing editor metadata", () => {
    const result = optimizeSvg(EDITOR_SVG);

    expect(result.data).toContain('d="M4 4 L20 20"');
    expect(result.data).not.toContain("inkscape:");
    expect(result.data).not.toContain("sodipodi:");
    expect(result.data).not.toContain("<metadata");
  });

  it("keeps the accessibility title element", () => {
    const result = optimizeSvg(EDITOR_SVG);

    expect(result.data).toContain("<title>Close icon</title>");
  });

  it("returns a single root svg element", () => {
    const result = optimizeSvg(EDITOR_SVG);

    expect(result.data.startsWith("<svg")).toBe(true);
    expect(result.data.endsWith("</svg>")).toBe(true);
    expect(result.data.match(/<svg/g)).toHaveLength(1);
  });
});
