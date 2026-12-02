import { describe, it, expect } from 'vitest';
import {
  CREATOR_SAFE_ZONE_SPECS,
  getTitleTruncationStatus,
  renderSafeZoneOverlayToCanvas,
  type SafeZonePreset,
  type SafeZoneRegion,
  type SafeZoneSpec,
} from './safe-zone-specs';

function createMockContext() {
  const calls: string[] = [];
  const drawImageArgs: number[][] = [];
  const fillTextArgs: string[] = [];

  const ctx: Record<string, unknown> = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    font: '',
    textBaseline: 'middle',
    clearRect: (...args: number[]) => {
      calls.push(`clearRect:${args.join(',')}`);
    },
    fillRect: (...args: number[]) => {
      calls.push(`fillRect:${args.join(',')}`);
    },
    strokeRect: (...args: number[]) => {
      calls.push(`strokeRect:${args.join(',')}`);
    },
    drawImage: (...args: unknown[]) => {
      calls.push('drawImage');
      drawImageArgs.push(args.filter((arg): arg is number => typeof arg === 'number'));
    },
    save: () => {
      calls.push('save');
    },
    restore: () => {
      calls.push('restore');
    },
    beginPath: () => {
      calls.push('beginPath');
    },
    closePath: () => {
      calls.push('closePath');
    },
    moveTo: () => {
      calls.push('moveTo');
    },
    lineTo: () => {
      calls.push('lineTo');
    },
    quadraticCurveTo: () => {
      calls.push('quadraticCurveTo');
    },
    fill: () => {
      calls.push('fill');
    },
    stroke: () => {
      calls.push('stroke');
    },
    setLineDash: () => {
      calls.push('setLineDash');
    },
    fillText: (text: string) => {
      calls.push('fillText');
      fillTextArgs.push(text);
    },
    measureText: (text: string) => ({ width: text.length * 12 }),
  };

  return {
    ctx: ctx as unknown as CanvasRenderingContext2D,
    calls,
    drawImageArgs,
    fillTextArgs,
  };
}

function createMockCanvas() {
  const mock = createMockContext();
  const canvas = {
    width: 0,
    height: 0,
    getContext: (contextId: string) => (contextId === '2d' ? mock.ctx : null),
  } as unknown as HTMLCanvasElement;

  return { canvas, ...mock };
}

function getPreset(spec: SafeZoneSpec, presetId: string): SafeZonePreset {
  const preset = spec.presets.find((candidate) => candidate.id === presetId);
  if (!preset) {
    throw new Error(`Missing preset: ${presetId}`);
  }
  return preset;
}

function getRegion(preset: SafeZonePreset, regionId: string): SafeZoneRegion {
  const region = preset.regions.find((candidate) => candidate.id === regionId);
  if (!region) {
    throw new Error(`Missing region: ${regionId}`);
  }
  return region;
}

function expectRegionInBounds(region: SafeZoneRegion): void {
  expect(region.xPct).toBeGreaterThanOrEqual(0);
  expect(region.yPct).toBeGreaterThanOrEqual(0);
  expect(region.wPct).toBeGreaterThan(0);
  expect(region.hPct).toBeGreaterThan(0);
  expect(region.xPct).toBeLessThanOrEqual(100);
  expect(region.yPct).toBeLessThanOrEqual(100);
  expect(region.wPct).toBeLessThanOrEqual(100);
  expect(region.hPct).toBeLessThanOrEqual(100);
  expect(region.xPct + region.wPct).toBeLessThanOrEqual(100.0001);
  expect(region.yPct + region.hPct).toBeLessThanOrEqual(100.0001);
  expect(['danger', 'safe', 'guide']).toContain(region.kind);
  expect(region.id.length).toBeGreaterThan(0);
  expect(region.label.length).toBeGreaterThan(0);
  expect(region.note.length).toBeGreaterThan(0);
}

describe('CREATOR_SAFE_ZONE_SPECS', () => {
  it('exports all five creator tool specs', () => {
    expect(Object.keys(CREATOR_SAFE_ZONE_SPECS).sort()).toEqual(
      [
        'instagram-reels-safe-zone',
        'youtube-banner-safe-area',
        'youtube-shorts-safe-zone',
        'youtube-thumbnail-safe-zone',
        'youtube-title-thumbnail-preview',
      ].sort()
    );
  });

  it('gives every spec a matching id, valid dimensions and at least one preset', () => {
    for (const [key, spec] of Object.entries(CREATOR_SAFE_ZONE_SPECS)) {
      expect(spec.id).toBe(key);
      expect(spec.name.length).toBeGreaterThan(0);
      expect(spec.width).toBeGreaterThan(0);
      expect(spec.height).toBeGreaterThan(0);
      expect(spec.presets.length).toBeGreaterThanOrEqual(1);
      expect(spec.aspectLabel.length).toBeGreaterThan(0);
    }
  });

  it('keeps every region inside percentage bounds and every preset id unique', () => {
    for (const spec of Object.values(CREATOR_SAFE_ZONE_SPECS)) {
      const presetIds = spec.presets.map((preset) => preset.id);
      expect(new Set(presetIds).size).toBe(presetIds.length);

      for (const preset of spec.presets) {
        expect(preset.label.length).toBeGreaterThan(0);
        expect(preset.regions.length).toBeGreaterThan(0);

        const regionIds = preset.regions.map((region) => region.id);
        expect(new Set(regionIds).size).toBe(regionIds.length);

        for (const region of preset.regions) {
          expectRegionInBounds(region);
        }
      }
    }
  });
});

describe('youtube-thumbnail-safe-zone spec', () => {
  const spec = CREATOR_SAFE_ZONE_SPECS['youtube-thumbnail-safe-zone'];

  it('uses 1280x720 at 16:9', () => {
    expect(spec.id).toBe('youtube-thumbnail-safe-zone');
    expect(spec.width).toBe(1280);
    expect(spec.height).toBe(720);
    expect(spec.aspectLabel).toBe('16:9');
  });

  it('defines the default preset regions exactly', () => {
    const preset = getPreset(spec, 'default');
    expect(preset.label).toBe('Standard YouTube');
    expect(preset.regions).toHaveLength(3);

    expect(getRegion(preset, 'duration-badge')).toMatchObject({
      label: 'Duration Badge',
      kind: 'danger',
      xPct: 80,
      yPct: 78,
      wPct: 18,
      hPct: 16,
    });
    expect(getRegion(preset, 'progress-bar')).toMatchObject({
      label: 'Progress Bar',
      kind: 'danger',
      xPct: 0,
      yPct: 95,
      wPct: 100,
      hPct: 5,
    });
    expect(getRegion(preset, 'safe-center')).toMatchObject({
      label: 'Safe Center',
      kind: 'safe',
      xPct: 8,
      yPct: 8,
      wPct: 84,
      hPct: 70,
    });
  });

  it('adds the TV overscan margin on top of all default regions', () => {
    const defaultPreset = getPreset(spec, 'default');
    const preset = getPreset(spec, 'tv-overscan');
    expect(preset.label).toBe('TV Overscan');
    expect(preset.regions).toHaveLength(defaultPreset.regions.length + 1);

    for (const region of defaultPreset.regions) {
      expect(getRegion(preset, region.id)).toMatchObject({
        xPct: region.xPct,
        yPct: region.yPct,
        wPct: region.wPct,
        hPct: region.hPct,
      });
    }

    expect(getRegion(preset, 'tv-overscan-margin')).toMatchObject({
      label: 'TV Overscan Margin',
      kind: 'guide',
      xPct: 5,
      yPct: 5,
      wPct: 90,
      hPct: 90,
    });
  });
});

describe('youtube-title-thumbnail-preview spec', () => {
  const spec = CREATOR_SAFE_ZONE_SPECS['youtube-title-thumbnail-preview'];

  it('uses 1280x720 at 16:9 with a single default preset', () => {
    expect(spec.width).toBe(1280);
    expect(spec.height).toBe(720);
    expect(spec.aspectLabel).toBe('16:9');
    expect(spec.presets).toHaveLength(1);
  });

  it('defines the duration badge and safe center regions', () => {
    const preset = getPreset(spec, 'default');
    expect(preset.regions).toHaveLength(2);

    expect(getRegion(preset, 'duration-badge')).toMatchObject({
      label: 'Duration Badge',
      kind: 'danger',
      xPct: 80,
      yPct: 78,
      wPct: 18,
      hPct: 16,
    });
    expect(getRegion(preset, 'safe-center')).toMatchObject({
      label: 'Safe Center',
      kind: 'safe',
      xPct: 8,
      yPct: 8,
      wPct: 84,
      hPct: 70,
    });
  });
});

describe('youtube-shorts-safe-zone spec', () => {
  const spec = CREATOR_SAFE_ZONE_SPECS['youtube-shorts-safe-zone'];

  it('uses 1080x1920 at 9:16', () => {
    expect(spec.width).toBe(1080);
    expect(spec.height).toBe(1920);
    expect(spec.aspectLabel).toBe('9:16');
  });

  it('defines the shorts UI regions exactly', () => {
    const preset = getPreset(spec, 'default');
    expect(preset.label).toBe('YouTube Shorts UI');
    expect(preset.regions).toHaveLength(4);

    expect(getRegion(preset, 'top-bar')).toMatchObject({
      label: 'Top Bar',
      kind: 'danger',
      xPct: 0,
      yPct: 0,
      wPct: 100,
      hPct: 14,
    });
    expect(getRegion(preset, 'right-action-rail')).toMatchObject({
      label: 'Right Action Rail',
      kind: 'danger',
      xPct: 82,
      yPct: 40,
      wPct: 18,
      hPct: 45,
    });
    expect(getRegion(preset, 'bottom-caption-channel')).toMatchObject({
      label: 'Bottom Caption & Channel',
      kind: 'danger',
      xPct: 0,
      yPct: 75,
      wPct: 82,
      hPct: 25,
    });
    expect(getRegion(preset, 'safe-zone')).toMatchObject({
      label: 'Safe Zone',
      kind: 'safe',
      xPct: 4,
      yPct: 14,
      wPct: 78,
      hPct: 61,
    });
  });
});

describe('instagram-reels-safe-zone spec', () => {
  const spec = CREATOR_SAFE_ZONE_SPECS['instagram-reels-safe-zone'];

  it('uses 1080x1920 at 9:16 with organic and meta-ad presets', () => {
    expect(spec.width).toBe(1080);
    expect(spec.height).toBe(1920);
    expect(spec.aspectLabel).toBe('9:16');
    expect(spec.presets.map((preset) => preset.id)).toEqual(['organic', 'meta-ad']);
  });

  it('defines the organic reel regions exactly', () => {
    const preset = getPreset(spec, 'organic');
    expect(preset.label).toBe('Organic Reel');
    expect(preset.regions).toHaveLength(4);

    expect(getRegion(preset, 'top-bar')).toMatchObject({
      label: 'Top Bar',
      kind: 'danger',
      xPct: 0,
      yPct: 0,
      wPct: 100,
      hPct: 14,
    });
    expect(getRegion(preset, 'right-action-rail')).toMatchObject({
      label: 'Right Action Rail',
      kind: 'danger',
      xPct: 82,
      yPct: 45,
      wPct: 18,
      hPct: 37,
    });
    expect(getRegion(preset, 'bottom-caption-audio')).toMatchObject({
      label: 'Bottom Caption & Audio',
      kind: 'danger',
      xPct: 0,
      yPct: 76,
      wPct: 82,
      hPct: 24,
    });
    expect(getRegion(preset, 'safe-zone')).toMatchObject({
      label: 'Safe Zone',
      kind: 'safe',
      xPct: 4,
      yPct: 14,
      wPct: 78,
      hPct: 62,
    });
  });

  it('defines the meta paid ad regions exactly', () => {
    const preset = getPreset(spec, 'meta-ad');
    expect(preset.label).toBe('Meta Paid Ad');
    expect(preset.regions).toHaveLength(3);

    expect(getRegion(preset, 'top-bar')).toMatchObject({
      label: 'Top Bar',
      kind: 'danger',
      xPct: 0,
      yPct: 0,
      wPct: 100,
      hPct: 14,
    });
    expect(getRegion(preset, 'bottom-cta-ad')).toMatchObject({
      label: 'Bottom CTA & Ad Overlay',
      kind: 'danger',
      xPct: 0,
      yPct: 65,
      wPct: 100,
      hPct: 35,
    });
    expect(getRegion(preset, 'safe-zone')).toMatchObject({
      label: 'Safe Zone',
      kind: 'safe',
      xPct: 4,
      yPct: 14,
      wPct: 78,
      hPct: 51,
    });
  });
});

describe('youtube-banner-safe-area spec', () => {
  const spec = CREATOR_SAFE_ZONE_SPECS['youtube-banner-safe-area'];

  it('uses 2560x1440 at 16:9', () => {
    expect(spec.width).toBe(2560);
    expect(spec.height).toBe(1440);
    expect(spec.aspectLabel).toBe('16:9');
  });

  it('defines the all-devices regions exactly', () => {
    const preset = getPreset(spec, 'all-zones');
    expect(preset.label).toBe('All Devices');
    expect(preset.regions).toHaveLength(4);

    expect(getRegion(preset, 'mobile-safe')).toMatchObject({
      label: 'Mobile & All-Devices Safe',
      kind: 'safe',
      xPct: 19.8,
      yPct: 35.3,
      wPct: 60.4,
      hPct: 29.4,
    });
    expect(getRegion(preset, 'tablet-safe')).toMatchObject({
      label: 'Tablet Safe',
      kind: 'guide',
      xPct: 13.8,
      yPct: 35.3,
      wPct: 72.5,
      hPct: 29.4,
    });
    expect(getRegion(preset, 'desktop-strip')).toMatchObject({
      label: 'Desktop Strip',
      kind: 'guide',
      xPct: 0,
      yPct: 35.3,
      wPct: 100,
      hPct: 29.4,
    });
    expect(getRegion(preset, 'full-canvas')).toMatchObject({
      label: 'Full TV Canvas',
      kind: 'guide',
      xPct: 0,
      yPct: 0,
      wPct: 100,
      hPct: 100,
    });
  });
});

describe('renderSafeZoneOverlayToCanvas', () => {
  it('sets canvas dimensions from the spec and clears it', () => {
    const spec = CREATOR_SAFE_ZONE_SPECS['youtube-shorts-safe-zone'];
    const { canvas, calls } = createMockCanvas();

    renderSafeZoneOverlayToCanvas(canvas, spec, 'default', null, {
      opacity: 1,
      showLabels: false,
    });

    expect(canvas.width).toBe(1080);
    expect(canvas.height).toBe(1920);
    expect(calls.some((call) => call.startsWith('clearRect'))).toBe(true);
  });

  it('paints the backdrop when not transparent-only', () => {
    const spec = CREATOR_SAFE_ZONE_SPECS['youtube-thumbnail-safe-zone'];
    const { canvas, calls } = createMockCanvas();

    renderSafeZoneOverlayToCanvas(canvas, spec, 'default', null, {
      opacity: 1,
      showLabels: false,
    });

    expect(calls).toContain('fillRect:0,0,1280,720');
  });

  it('skips the backdrop and image when transparent-only is set', () => {
    const spec = CREATOR_SAFE_ZONE_SPECS['youtube-thumbnail-safe-zone'];
    const { canvas, calls, drawImageArgs } = createMockCanvas();
    const image = { width: 640, height: 360 } as unknown as HTMLImageElement;

    renderSafeZoneOverlayToCanvas(canvas, spec, 'default', image, {
      opacity: 1,
      showLabels: false,
      transparentOnly: true,
    });

    expect(calls).not.toContain('fillRect:0,0,1280,720');
    expect(drawImageArgs).toHaveLength(0);
  });

  it('draws an image with cover-fit centering', () => {
    const spec = CREATOR_SAFE_ZONE_SPECS['youtube-thumbnail-safe-zone'];
    const { canvas, drawImageArgs } = createMockCanvas();
    const image = { width: 400, height: 1000 } as unknown as HTMLImageElement;

    renderSafeZoneOverlayToCanvas(canvas, spec, 'default', image, {
      opacity: 1,
      showLabels: false,
    });

    expect(drawImageArgs).toHaveLength(1);
    const [dx, dy, dw, dh] = drawImageArgs[0];
    expect(dx).toBe(0);
    expect(dy).toBe(-1240);
    expect(dw).toBe(1280);
    expect(dh).toBe(3200);
  });

  it('falls back to the first preset when the preset id is unknown', () => {
    const spec = CREATOR_SAFE_ZONE_SPECS['youtube-thumbnail-safe-zone'];
    const { canvas, fillTextArgs } = createMockCanvas();

    renderSafeZoneOverlayToCanvas(canvas, spec, 'does-not-exist', null, {
      opacity: 1,
      showLabels: true,
    });

    expect(fillTextArgs.length).toBe(spec.presets[0].regions.length);
  });

  it('draws region labels only when showLabels is enabled', () => {
    const spec = CREATOR_SAFE_ZONE_SPECS['youtube-banner-safe-area'];
    const withoutLabels = createMockCanvas();
    const withLabels = createMockCanvas();

    renderSafeZoneOverlayToCanvas(withoutLabels.canvas, spec, 'all-zones', null, {
      opacity: 1,
      showLabels: false,
    });
    renderSafeZoneOverlayToCanvas(withLabels.canvas, spec, 'all-zones', null, {
      opacity: 1,
      showLabels: true,
    });

    expect(withoutLabels.fillTextArgs).toHaveLength(0);
    expect(withLabels.fillTextArgs.length).toBe(spec.presets[0].regions.length);
  });

  it('clamps out-of-range opacity without throwing', () => {
    const spec = CREATOR_SAFE_ZONE_SPECS['instagram-reels-safe-zone'];
    const { canvas, calls } = createMockCanvas();

    expect(() => {
      renderSafeZoneOverlayToCanvas(canvas, spec, 'organic', null, {
        opacity: 5,
        showLabels: true,
        transparentOnly: true,
      });
    }).not.toThrow();

    expect(calls.some((call) => call.startsWith('clearRect'))).toBe(true);
  });

  it('renders every spec and preset without throwing', () => {
    for (const spec of Object.values(CREATOR_SAFE_ZONE_SPECS)) {
      for (const preset of spec.presets) {
        const { canvas } = createMockCanvas();
        expect(() => {
          renderSafeZoneOverlayToCanvas(canvas, spec, preset.id, null, {
            opacity: 0.75,
            showLabels: true,
            darkBackdrop: true,
          });
        }).not.toThrow();
        expect(canvas.width).toBe(spec.width);
        expect(canvas.height).toBe(spec.height);
      }
    }
  });
});

describe('getTitleTruncationStatus', () => {
  it('marks titles of exactly 50 characters as optimal', () => {
    const result = getTitleTruncationStatus('a'.repeat(50));
    expect(result.length).toBe(50);
    expect(result.status).toBe('optimal');
    expect(result.mobileTruncated).toBe(false);
    expect(result.desktopTruncated).toBe(false);
    expect(result.message.length).toBeGreaterThan(0);
  });

  it('marks short and empty titles as optimal', () => {
    for (const title of ['', 'Short title', 'a'.repeat(10)]) {
      const result = getTitleTruncationStatus(title);
      expect(result.status).toBe('optimal');
      expect(result.mobileTruncated).toBe(false);
      expect(result.desktopTruncated).toBe(false);
    }
  });

  it('warns between 51 and 60 characters', () => {
    for (const length of [51, 55, 60]) {
      const result = getTitleTruncationStatus('b'.repeat(length));
      expect(result.length).toBe(length);
      expect(result.status).toBe('warning');
      expect(result.mobileTruncated).toBe(true);
      expect(result.desktopTruncated).toBe(false);
      expect(result.message.length).toBeGreaterThan(0);
    }
  });

  it('reports truncated above 60 characters', () => {
    for (const length of [61, 80, 120]) {
      const result = getTitleTruncationStatus('c'.repeat(length));
      expect(result.length).toBe(length);
      expect(result.status).toBe('truncated');
      expect(result.mobileTruncated).toBe(true);
      expect(result.desktopTruncated).toBe(true);
      expect(result.message.length).toBeGreaterThan(0);
    }
  });

  it('trims surrounding whitespace before measuring length', () => {
    const result = getTitleTruncationStatus(`   ${'d'.repeat(50)}   `);
    expect(result.length).toBe(50);
    expect(result.status).toBe('optimal');
    expect(result.mobileTruncated).toBe(false);
    expect(result.desktopTruncated).toBe(false);
  });

  it('trims whitespace before classifying a longer title', () => {
    const result = getTitleTruncationStatus(`  ${'e'.repeat(61)}  `);
    expect(result.length).toBe(61);
    expect(result.status).toBe('truncated');
  });

  it('returns one of the three allowed statuses for arbitrary input', () => {
    for (const title of ['', ' ', 'hello world', 'f'.repeat(200)]) {
      const result = getTitleTruncationStatus(title);
      expect(['optimal', 'warning', 'truncated']).toContain(result.status);
      expect(result.length).toBe(title.trim().length);
    }
  });
});
