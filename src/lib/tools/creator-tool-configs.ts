import type { ToolConfig } from '../../types';
import type { CreatorSafeZoneToolId } from './safe-zone-specs';

export type { CreatorSafeZoneToolId };

export const CREATOR_TOOL_CONFIGS: Record<CreatorSafeZoneToolId, ToolConfig> = {
  'youtube-thumbnail-safe-zone': {
    id: 'youtube-thumbnail-safe-zone',
    seoDescription: 'See which parts of a YouTube thumbnail the time stamp and small screens can hide. Test your own thumbnail in the browser.',
    status: 'live',
    category: 'analyze',
    icon: 'crop',
    path: '/tools/youtube-thumbnail-safe-zone/',
    name: 'YouTube Thumbnail Safe Zone',
    description: 'Identify the safe zone for YouTube thumbnails to ensure key elements are visible across all devices',
    longDescription: 'The YouTube Thumbnail Safe Zone tool helps creators identify the protected area within their thumbnail where critical elements like faces, text, and branding should be placed to remain visible in YouTube\'s various display formats. YouTube thumbnails are cropped differently on desktop, mobile, and TV platforms, and elements outside the safe zone may be cut off or hidden. This tool provides the recommended safe zone dimensions and guidelines to maximize thumbnail visibility and click-through rates across all devices.',
  },
  'youtube-title-thumbnail-preview': {
    id: 'youtube-title-thumbnail-preview',
    seoDescription: 'Preview a YouTube title and thumbnail together before you publish, and see where a long title is cut.',
    status: 'live',
    category: 'analyze',
    icon: 'crop',
    path: '/tools/youtube-title-thumbnail-preview/',
    name: 'YouTube Title Thumbnail Preview',
    description: 'Preview how YouTube video titles appear alongside thumbnails in search and suggestion feeds',
    longDescription: 'This tool allows creators to preview how their video title and thumbnail combination will appear in YouTube\'s search and suggestion interfaces. Since YouTube displays titles with thumbnails in various contexts - search results, subscription feed, and recommendations - the combined visual impact is critical for click-through rates. The tool shows the title-safe area, font rendering, and how the thumbnail and title interact visually within the constrained preview space.',
  },
  'youtube-shorts-safe-zone': {
    id: 'youtube-shorts-safe-zone',
    seoDescription: 'See where the YouTube Shorts buttons and captions cover a 1080 x 1920 video, and keep your text in the clear area.',
    status: 'live',
    category: 'analyze',
    icon: 'crop',
    path: '/tools/youtube-shorts-safe-zone/',
    name: 'YouTube Shorts Safe Zone',
    description: 'Define the safe zone for YouTube Shorts content to prevent important elements from being cut off',
    longDescription: 'YouTube Shorts vertical video format has specific safe zone requirements to ensure content remains visible within the 9:16 aspect ratio player interface. This tool identifies the central safe area where creators should place faces, text, logos, and other key elements to avoid them being hidden by YouTube\'s UI controls, video progress bar, or sidebar elements that appear around Shorts content. Essential for creating Shorts that look professional and complete.',
  },
  'instagram-reels-safe-zone': {
    id: 'instagram-reels-safe-zone',
    seoDescription: 'See where the Instagram Reels buttons and caption cover a 1080 x 1920 video, and keep your text in the clear area.',
    status: 'live',
    category: 'analyze',
    icon: 'crop',
    path: '/tools/instagram-reels-safe-zone/',
    name: 'Instagram Reels Safe Zone',
    description: 'Identify the safe zone for Instagram Reels to keep key content visible within the feed and explore formats',
    longDescription: 'Instagram Reels uses a 9:16 vertical format with UI elements that can overlay or crop content depending on whether the video is viewed in the feed, on the Reels tab, or in explore. This tool defines the safe zone where creators should place faces, text, captions, and branding to ensure critical elements remain visible across all Reels viewing contexts. The safe zone accounts for Instagram\'s profile picture circle, caption area, and various UI interactions that affect Reels display.',
  },
  'youtube-banner-safe-area': {
    id: 'youtube-banner-safe-area',
    seoDescription: 'See which part of a YouTube banner shows on phones, computers and TVs, and place your logo and text in the safe area.',
    status: 'live',
    category: 'analyze',
    icon: 'crop',
    path: '/tools/youtube-banner-safe-area/',
    name: 'YouTube Banner Safe Area',
    description: 'Define the safe zone for YouTube channel art to ensure key elements are visible across all devices and layouts',
    longDescription: 'YouTube channel banners have different safe area requirements depending on whether they are viewed on desktop, mobile, or TV. Elements placed too close to the edges may be hidden by browser chrome, UI controls, or on different screen sizes. This tool provides the recommended safe area guidelines for channel art, helping creators place their logo, channel name, and key visual elements in the protected central area that remains visible across all viewing platforms and device sizes.',
  },
};
