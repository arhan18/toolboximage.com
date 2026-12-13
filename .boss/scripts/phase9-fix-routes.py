from pathlib import Path
import re

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

REAL_HOME_TOOLS = '''const tools: Tool[] = [
  { name: "Compress", category: "compress", categoryLabel: "Compress", href: "/compressor/", description: "Shrink JPG, PNG, WebP, and AVIF in your browser." },
  { name: "Optimize SVG", category: "compress", categoryLabel: "Compress", href: "/tools/svg-optimizer/", description: "Strip metadata and minify SVG markup locally." },
  { name: "Convert", category: "convert", categoryLabel: "Convert", href: "/tools/converter/", description: "Convert between JPG, PNG, WebP, and AVIF." },
  { name: "Image to PDF", category: "convert", categoryLabel: "Convert", href: "/tools/image-to-pdf/", description: "Combine images into a clean, shareable PDF." },
  { name: "HEIC to JPG", category: "convert", categoryLabel: "Convert", href: "/tools/heic-converter/", description: "Convert iPhone HEIC photos to JPG or PNG." },
  { name: "ICO Converter", category: "convert", categoryLabel: "Convert", href: "/tools/ico-converter/", description: "Create multi-size .ico favicons from any image." },
  { name: "Resize", category: "resize-crop", categoryLabel: "Resize & Crop", href: "/tools/resizer/", description: "Set exact width and height before you export." },
  { name: "Crop", category: "resize-crop", categoryLabel: "Resize & Crop", href: "/tools/cropper/", description: "Trim edges and keep only the frame you need." },
  { name: "Passport photo", category: "resize-crop", categoryLabel: "Resize & Crop", href: "/tools/passport/", description: "Format ID photos to official passport sizes." },
  { name: "Circle Crop", category: "resize-crop", categoryLabel: "Resize & Crop", href: "/tools/circle-crop/", description: "Crop avatars and badges into clean circles." },
  { name: "Remove background", category: "edit", categoryLabel: "Edit", href: "/tools/background-remover/", description: "Isolate subjects locally with browser AI." },
  { name: "Rotate & Flip", category: "edit", categoryLabel: "Edit", href: "/tools/rotator/", description: "Turn or mirror images in one click." },
  { name: "Watermark", category: "edit", categoryLabel: "Edit", href: "/tools/watermark/", description: "Add custom text watermarks before sharing." },
  { name: "Redact PII", category: "edit", categoryLabel: "Edit", href: "/tools/image-redactor/", description: "Blackout, pixelate, or blur sensitive areas." },
  { name: "Metadata", category: "analyze", categoryLabel: "Analyze", href: "/tools/metadata/", description: "Inspect and strip EXIF camera details." },
  { name: "Color Picker", category: "analyze", categoryLabel: "Analyze", href: "/tools/color-picker/", description: "Sample exact HEX and RGB colors from any image." },
];'''

# 1. Fix HomeContent.astro
hc_p = ROOT / 'src/components/home/HomeContent.astro'
hc = hc_p.read_text(encoding='utf-8')
hc = re.sub(r'const tools: Tool\[\] = \[.*?\];', REAL_HOME_TOOLS, hc, flags=re.DOTALL)
hc = hc.replace(
    '<h1 id="home-title">Draw it, drop it, done.</h1>',
    '<h1 id="home-title">Every image tool you need.<br />Nothing <span class="sketch-highlight">leaves your device.</span></h1>',
)
hc = hc.replace(
    '<p class="sb-lede">A clean little workbench for everyday files. Pick a tool, add your files on this page, and keep working right here.</p>',
    '<p class="sb-lede">Compress, convert, resize and edit images right in your browser. Free, no sign-up, no uploads.</p>',
)
hc_p.write_text(hc, encoding='utf-8')
print('Fixed HomeContent.astro routes & hero')

# 2. Fix image-tools.astro
REAL_DIR_TOOLS = '''const tools = [
  { name: 'Image Compressor', href: '/compressor/', cat: 'compress' },
  { name: 'SVG Optimizer', href: '/tools/svg-optimizer/', cat: 'compress' },
  { name: 'Image Converter', href: '/tools/converter/', cat: 'convert' },
  { name: 'Image to PDF', href: '/tools/image-to-pdf/', cat: 'convert' },
  { name: 'HEIC to JPG', href: '/tools/heic-converter/', cat: 'convert' },
  { name: 'ICO Converter', href: '/tools/ico-converter/', cat: 'convert' },
  { name: 'Image Resizer', href: '/tools/resizer/', cat: 'resize-crop' },
  { name: 'Image Cropper', href: '/tools/cropper/', cat: 'resize-crop' },
  { name: 'Passport Photo Maker', href: '/tools/passport/', cat: 'resize-crop' },
  { name: 'Circle Crop', href: '/tools/circle-crop/', cat: 'resize-crop' },
  { name: 'Background Remover', href: '/tools/background-remover/', cat: 'edit' },
  { name: 'Rotate & Flip', href: '/tools/rotator/', cat: 'edit' },
  { name: 'Image Watermark', href: '/tools/watermark/', cat: 'edit' },
  { name: 'Image Redactor', href: '/tools/image-redactor/', cat: 'edit' },
  { name: 'Metadata Viewer', href: '/tools/metadata/', cat: 'analyze' },
  { name: 'Color Picker', href: '/tools/color-picker/', cat: 'analyze' },
  { name: 'YouTube Thumbnail Safe Zone', href: '/tools/youtube-thumbnail-safe-zone/', cat: 'creators' },
  { name: 'YouTube Shorts Safe Zone', href: '/tools/youtube-shorts-safe-zone/', cat: 'creators' },
  { name: 'Instagram Reels Safe Zone', href: '/tools/instagram-reels-safe-zone/', cat: 'creators' },
  { name: 'YouTube Banner Safe Area', href: '/tools/youtube-banner-safe-area/', cat: 'creators' },
  { name: 'YouTube Title & Thumbnail Preview', href: '/tools/youtube-title-thumbnail-preview/', cat: 'creators' },
];'''

it_p = ROOT / 'src/pages/image-tools.astro'
it = it_p.read_text(encoding='utf-8')
it = re.sub(r'const tools = \[.*?\];', REAL_DIR_TOOLS, it, flags=re.DOTALL)
it_p.write_text(it, encoding='utf-8')
print('Fixed image-tools.astro routes')
