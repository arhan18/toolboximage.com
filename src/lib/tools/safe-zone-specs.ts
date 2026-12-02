export type CreatorSafeZoneToolId =
  | 'youtube-thumbnail-safe-zone'
  | 'youtube-title-thumbnail-preview'
  | 'youtube-shorts-safe-zone'
  | 'instagram-reels-safe-zone'
  | 'youtube-banner-safe-area';

export interface SafeZoneRegion {
  id: string;
  label: string;
  kind: 'danger' | 'safe' | 'guide';
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  note: string;
}

export interface SafeZonePreset {
  id: string;
  label: string;
  regions: SafeZoneRegion[];
}

export interface SafeZoneSpec {
  id: CreatorSafeZoneToolId;
  name: string;
  width: number;
  height: number;
  aspectLabel: string;
  presets: SafeZonePreset[];
}

const FONT_FAMILY = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const DARK_BACKDROP = '#0f172a';
const LIGHT_BACKDROP = '#f8fafc';

function youtubeThumbnailDefaultRegions(): SafeZoneRegion[] {
  return [
    {
      id: 'duration-badge',
      label: 'Duration Badge',
      kind: 'danger',
      xPct: 80,
      yPct: 78,
      wPct: 18,
      hPct: 16,
      note: 'Bottom-right overlay where YouTube prints the video duration.',
    },
    {
      id: 'progress-bar',
      label: 'Progress Bar',
      kind: 'danger',
      xPct: 0,
      yPct: 95,
      wPct: 100,
      hPct: 5,
      note: 'Hover and mobile progress bar that covers the lowest edge of the thumbnail.',
    },
    {
      id: 'safe-center',
      label: 'Safe Center',
      kind: 'safe',
      xPct: 8,
      yPct: 8,
      wPct: 84,
      hPct: 70,
      note: 'Keep the subject and key text inside this area so nothing important is hidden.',
    },
  ];
}

function titlePreviewRegions(): SafeZoneRegion[] {
  return [
    {
      id: 'duration-badge',
      label: 'Duration Badge',
      kind: 'danger',
      xPct: 80,
      yPct: 78,
      wPct: 18,
      hPct: 16,
      note: 'The duration badge sits over the bottom-right corner of the thumbnail.',
    },
    {
      id: 'safe-center',
      label: 'Safe Center',
      kind: 'safe',
      xPct: 8,
      yPct: 8,
      wPct: 84,
      hPct: 70,
      note: 'Main subject and text should stay inside this area next to the title.',
    },
  ];
}

function youtubeShortsRegions(): SafeZoneRegion[] {
  return [
    {
      id: 'top-bar',
      label: 'Top Bar',
      kind: 'danger',
      xPct: 0,
      yPct: 0,
      wPct: 100,
      hPct: 14,
      note: 'Status bar, camera and search controls cover the top of the frame.',
    },
    {
      id: 'right-action-rail',
      label: 'Right Action Rail',
      kind: 'danger',
      xPct: 82,
      yPct: 40,
      wPct: 18,
      hPct: 45,
      note: 'Like, comment, share and sound buttons stack over the right edge.',
    },
    {
      id: 'bottom-caption-channel',
      label: 'Bottom Caption & Channel',
      kind: 'danger',
      xPct: 0,
      yPct: 75,
      wPct: 82,
      hPct: 25,
      note: 'Caption, channel name and description sit over the bottom area.',
    },
    {
      id: 'safe-zone',
      label: 'Safe Zone',
      kind: 'safe',
      xPct: 4,
      yPct: 14,
      wPct: 78,
      hPct: 61,
      note: 'Place the subject and any essential text inside this area.',
    },
  ];
}

function instagramReelsOrganicRegions(): SafeZoneRegion[] {
  return [
    {
      id: 'top-bar',
      label: 'Top Bar',
      kind: 'danger',
      xPct: 0,
      yPct: 0,
      wPct: 100,
      hPct: 14,
      note: 'Camera, inbox and status controls cover the top of the reel.',
    },
    {
      id: 'right-action-rail',
      label: 'Right Action Rail',
      kind: 'danger',
      xPct: 82,
      yPct: 45,
      wPct: 18,
      hPct: 37,
      note: 'Like, comment, share and save buttons stack over the right edge.',
    },
    {
      id: 'bottom-caption-audio',
      label: 'Bottom Caption & Audio',
      kind: 'danger',
      xPct: 0,
      yPct: 76,
      wPct: 82,
      hPct: 24,
      note: 'Caption, username and audio marquee cover the bottom area.',
    },
    {
      id: 'safe-zone',
      label: 'Safe Zone',
      kind: 'safe',
      xPct: 4,
      yPct: 14,
      wPct: 78,
      hPct: 62,
      note: 'Keep faces, product and text inside this area for a clean organic reel.',
    },
  ];
}

function instagramReelsMetaAdRegions(): SafeZoneRegion[] {
  return [
    {
      id: 'top-bar',
      label: 'Top Bar',
      kind: 'danger',
      xPct: 0,
      yPct: 0,
      wPct: 100,
      hPct: 14,
      note: 'Reel top bar and status controls cover the top of a paid placement.',
    },
    {
      id: 'bottom-cta-ad',
      label: 'Bottom CTA & Ad Overlay',
      kind: 'danger',
      xPct: 0,
      yPct: 65,
      wPct: 100,
      hPct: 35,
      note: 'Call-to-action button, ad label and caption cover the bottom third.',
    },
    {
      id: 'safe-zone',
      label: 'Safe Zone',
      kind: 'safe',
      xPct: 4,
      yPct: 14,
      wPct: 78,
      hPct: 51,
      note: 'Keep the hook, product and essential text inside this paid-ad safe area.',
    },
  ];
}

function youtubeBannerRegions(): SafeZoneRegion[] {
  return [
    {
      id: 'mobile-safe',
      label: 'Mobile & All-Devices Safe',
      kind: 'safe',
      xPct: 19.8,
      yPct: 35.3,
      wPct: 60.4,
      hPct: 29.4,
      note: '1546x423 px centered area that stays visible on mobile and every device.',
    },
    {
      id: 'tablet-safe',
      label: 'Tablet Safe',
      kind: 'guide',
      xPct: 13.8,
      yPct: 35.3,
      wPct: 72.5,
      hPct: 29.4,
      note: '1855x423 px centered area visible on tablet and larger screens.',
    },
    {
      id: 'desktop-strip',
      label: 'Desktop Strip',
      kind: 'guide',
      xPct: 0,
      yPct: 35.3,
      wPct: 100,
      hPct: 29.4,
      note: '2560x423 px centered strip used on desktop and TV layouts.',
    },
    {
      id: 'full-canvas',
      label: 'Full TV Canvas',
      kind: 'guide',
      xPct: 0,
      yPct: 0,
      wPct: 100,
      hPct: 100,
      note: 'The complete 2560x1440 px banner canvas that TV screens can display.',
    },
  ];
}

export const CREATOR_SAFE_ZONE_SPECS: Record<CreatorSafeZoneToolId, SafeZoneSpec> = {
  'youtube-thumbnail-safe-zone': {
    id: 'youtube-thumbnail-safe-zone',
    name: 'YouTube Thumbnail Safe Zone',
    width: 1280,
    height: 720,
    aspectLabel: '16:9',
    presets: [
      {
        id: 'default',
        label: 'Standard YouTube',
        regions: youtubeThumbnailDefaultRegions(),
      },
      {
        id: 'tv-overscan',
        label: 'TV Overscan',
        regions: [
          ...youtubeThumbnailDefaultRegions(),
          {
            id: 'tv-overscan-margin',
            label: 'TV Overscan Margin',
            kind: 'guide',
            xPct: 5,
            yPct: 5,
            wPct: 90,
            hPct: 90,
            note: 'Older TVs can crop the outer 5% of the frame, so keep text inside this margin.',
          },
        ],
      },
    ],
  },
  'youtube-title-thumbnail-preview': {
    id: 'youtube-title-thumbnail-preview',
    name: 'YouTube Title & Thumbnail Preview',
    width: 1280,
    height: 720,
    aspectLabel: '16:9',
    presets: [
      {
        id: 'default',
        label: 'Standard YouTube',
        regions: titlePreviewRegions(),
      },
    ],
  },
  'youtube-shorts-safe-zone': {
    id: 'youtube-shorts-safe-zone',
    name: 'YouTube Shorts Safe Zone',
    width: 1080,
    height: 1920,
    aspectLabel: '9:16',
    presets: [
      {
        id: 'default',
        label: 'YouTube Shorts UI',
        regions: youtubeShortsRegions(),
      },
    ],
  },
  'instagram-reels-safe-zone': {
    id: 'instagram-reels-safe-zone',
    name: 'Instagram Reels Safe Zone',
    width: 1080,
    height: 1920,
    aspectLabel: '9:16',
    presets: [
      {
        id: 'organic',
        label: 'Organic Reel',
        regions: instagramReelsOrganicRegions(),
      },
      {
        id: 'meta-ad',
        label: 'Meta Paid Ad',
        regions: instagramReelsMetaAdRegions(),
      },
    ],
  },
  'youtube-banner-safe-area': {
    id: 'youtube-banner-safe-area',
    name: 'YouTube Banner Safe Area',
    width: 2560,
    height: 1440,
    aspectLabel: '16:9',
    presets: [
      {
        id: 'all-zones',
        label: 'All Devices',
        regions: youtubeBannerRegions(),
      },
    ],
  },
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function buildFont(size: number): string {
  return `600 ${size}px ${FONT_FAMILY}`;
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): void {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function fitLabel(
  ctx: CanvasRenderingContext2D,
  label: string,
  maxWidth: number,
  fontSize: number
): string {
  ctx.font = buildFont(fontSize);
  if (ctx.measureText(label).width <= maxWidth) {
    return label;
  }
  let truncated = label;
  while (truncated.length > 1) {
    truncated = truncated.slice(0, -1);
    const candidate = `${truncated.trimEnd()}\u2026`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      return candidate;
    }
  }
  return '\u2026';
}

function labelBackground(kind: SafeZoneRegion['kind'], opacity: number): string {
  const alpha = Math.min(0.95, 0.55 + opacity * 0.4);
  switch (kind) {
    case 'danger':
      return `rgba(153, 27, 27, ${alpha})`;
    case 'safe':
      return `rgba(21, 128, 61, ${alpha})`;
    default:
      return `rgba(30, 64, 175, ${alpha})`;
  }
}

function drawRegionLabel(
  ctx: CanvasRenderingContext2D,
  region: SafeZoneRegion,
  x: number,
  y: number,
  width: number,
  height: number,
  opacity: number
): void {
  const inset = Math.max(6, Math.round(Math.min(width, height) * 0.08));
  const availableWidth = width - inset * 2;
  const availableHeight = height - inset * 2;
  if (availableWidth < 24 || availableHeight < 12) {
    return;
  }

  const baseFontSize = clamp(Math.round(Math.min(width, height) * 0.16), 11, 26);
  let fontSize = baseFontSize;
  let pillHeight = Math.round(fontSize * 1.7);
  if (pillHeight > availableHeight) {
    fontSize = Math.max(9, Math.floor(availableHeight / 1.7));
    pillHeight = Math.round(fontSize * 1.7);
  }
  if (fontSize < 9 || pillHeight > availableHeight) {
    return;
  }

  const padX = Math.max(6, Math.round(fontSize * 0.55));
  const textWidthLimit = Math.max(18, availableWidth - padX * 2);

  ctx.save();
  ctx.font = buildFont(fontSize);
  let text = region.label;
  while (fontSize > 9 && ctx.measureText(text).width > textWidthLimit) {
    fontSize -= 1;
    ctx.font = buildFont(fontSize);
  }
  text = fitLabel(ctx, text, textWidthLimit, fontSize);

  const textWidth = ctx.measureText(text).width;
  const pillWidth = Math.min(availableWidth, Math.round(textWidth + padX * 2));
  const pillX = x + inset;
  const pillY = y + inset;
  const radius = Math.min(Math.round(pillHeight / 2), 12);

  roundedRectPath(ctx, pillX, pillY, pillWidth, pillHeight, radius);
  ctx.fillStyle = labelBackground(region.kind, opacity);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    text,
    pillX + padX,
    pillY + pillHeight / 2,
    Math.max(8, pillWidth - padX * 2)
  );
  ctx.restore();
}

export function renderSafeZoneOverlayToCanvas(
  canvas: HTMLCanvasElement,
  spec: SafeZoneSpec,
  presetId: string,
  image: HTMLImageElement | null,
  options: { opacity: number; showLabels: boolean; transparentOnly?: boolean; darkBackdrop?: boolean }
): void {
  canvas.width = spec.width;
  canvas.height = spec.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return;
  }

  const opacity = Number.isFinite(options.opacity) ? clamp(options.opacity, 0, 1) : 1;

  ctx.clearRect(0, 0, spec.width, spec.height);

  if (!options.transparentOnly) {
    ctx.fillStyle = options.darkBackdrop ? DARK_BACKDROP : LIGHT_BACKDROP;
    ctx.fillRect(0, 0, spec.width, spec.height);

    if (image && image.width > 0 && image.height > 0) {
      const scale = Math.max(spec.width / image.width, spec.height / image.height);
      const drawWidth = image.width * scale;
      const drawHeight = image.height * scale;
      const drawX = (spec.width - drawWidth) / 2;
      const drawY = (spec.height - drawHeight) / 2;
      ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
    }
  }

  const preset = spec.presets.find((candidate) => candidate.id === presetId) ?? spec.presets[0];
  if (!preset) {
    return;
  }

  const lineWidth = Math.max(2, Math.round(Math.min(spec.width, spec.height) * 0.0035));

  for (const region of preset.regions) {
    const x = (region.xPct / 100) * spec.width;
    const y = (region.yPct / 100) * spec.height;
    const width = (region.wPct / 100) * spec.width;
    const height = (region.hPct / 100) * spec.height;

    ctx.save();

    if (region.kind === 'danger') {
      ctx.fillStyle = `rgba(239, 68, 68, ${opacity * 0.38})`;
      ctx.fillRect(x, y, width, height);
      ctx.strokeStyle = `rgba(239, 68, 68, ${Math.min(1, opacity + 0.25)})`;
      ctx.lineWidth = lineWidth;
      ctx.setLineDash([]);
      ctx.strokeRect(x, y, width, height);
    } else if (region.kind === 'safe') {
      ctx.fillStyle = `rgba(34, 197, 94, ${opacity * 0.14})`;
      ctx.fillRect(x, y, width, height);
      ctx.strokeStyle = `rgba(34, 197, 94, ${Math.min(1, opacity + 0.3)})`;
      ctx.lineWidth = lineWidth;
      ctx.setLineDash([]);
      ctx.strokeRect(x, y, width, height);
    } else {
      ctx.strokeStyle = `rgba(59, 130, 246, ${Math.min(1, opacity + 0.25)})`;
      ctx.lineWidth = lineWidth;
      ctx.setLineDash([lineWidth * 3, lineWidth * 2]);
      ctx.strokeRect(x, y, width, height);
      ctx.setLineDash([]);
    }

    if (options.showLabels) {
      drawRegionLabel(ctx, region, x, y, width, height, opacity);
    }

    ctx.restore();
  }
}

export function getTitleTruncationStatus(title: string): {
  length: number;
  mobileTruncated: boolean;
  desktopTruncated: boolean;
  status: 'optimal' | 'warning' | 'truncated';
  message: string;
} {
  const len = title.trim().length;

  if (len <= 50) {
    return {
      length: len,
      mobileTruncated: false,
      desktopTruncated: false,
      status: 'optimal',
      message: 'Title fits on mobile and desktop without truncation.',
    };
  }

  if (len <= 60) {
    return {
      length: len,
      mobileTruncated: true,
      desktopTruncated: false,
      status: 'warning',
      message: 'Title may truncate on mobile. Keep it at 50 characters or fewer.',
    };
  }

  return {
    length: len,
    mobileTruncated: true,
    desktopTruncated: true,
    status: 'truncated',
    message: 'Title truncates on both mobile and desktop. Shorten it.',
  };
}
