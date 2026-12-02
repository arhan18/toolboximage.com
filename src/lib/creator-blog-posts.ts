export interface CreatorBlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: 'guides';
  tags: string[];
  readMinutes: number;
  toolHref: string;
  toolName: string;
  bodyHtml: string;
}

export const CREATOR_BLOG_POSTS: CreatorBlogPost[] = [
  {
    slug: 'youtube-thumbnail-safe-zone-guide',
    title: 'YouTube Thumbnail Safe Zone: Where to Keep Your Text and Face',
    description:
      'A simple guide to the 1280x720 YouTube thumbnail size and the safe zone that keeps your text and face visible on every screen.',
    date: '2026-12-03',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['youtube', 'thumbnails', 'safe zone', 'design'],
    readMinutes: 5,
    toolHref: '/tools/youtube-thumbnail-safe-zone/',
    toolName: 'YouTube Thumbnail Safe Zone Checker',
    bodyHtml: `
      <h2>Start with the right size</h2>
      <p>A YouTube thumbnail should be <strong>1280 by 720 pixels</strong>. That is a 16:9 shape, the same shape as the video player. YouTube accepts images down to 640 by 360 pixels, but small files look soft on large screens. Keep the file under <strong>2 MB</strong> and use JPG or PNG.</p>
      <p>If you build at 1280 by 720 from the start, you never need to crop later. Cropping later is where most text gets cut off.</p>

      <h2>What the safe zone means</h2>
      <p>The safe zone is the middle part of the image that stays visible on every device. Some screens are wide. Some are phones held sideways. Some views show the duration badge in the bottom right corner. Content near the edges can be hidden.</p>
      <p>A practical safe area is the central <strong>1120 by 560 pixels</strong>. Keep faces, product shots, and important words inside that box.</p>
      <ul>
        <li>Keep the main subject inside 1120 by 560 pixels.</li>
        <li>Leave about 80 pixels of empty space on each side.</li>
        <li>Keep text at least 60 pixels tall so it reads on a phone.</li>
        <li>Avoid the bottom right 200 by 80 pixel corner where the duration badge sits.</li>
      </ul>

      <h2>Test before you upload</h2>
      <p>Open the <a href="/tools/youtube-thumbnail-safe-zone/">YouTube Thumbnail Safe Zone Checker</a> and drop your image in. It draws the safe area and the badge corner on top of your design. If a word crosses the line, move it inward.</p>
      <p>Also check the thumbnail at small size. Shrink your browser window until the preview is about 210 pixels wide. That is close to what a phone feed shows. If you cannot read the text at that size, the text is too small.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Text touching the left or right edge.</li>
        <li>A face half outside the frame after cropping.</li>
        <li>Too many words. Two to four words work best.</li>
        <li>A logo placed in the bottom right corner, behind the duration badge.</li>
      </ul>

      <h2>Keep the file light</h2>
      <p>Large images load slowly and can look worse after YouTube compresses them. If your file is over 2 MB, run it through our <a href="/compressor/">image compressor</a> first, then check the safe zone again. Compression can shift fine detail, so a second look is worth it.</p>
      <p>Good thumbnails are simple: one clear subject, one short line of text, and space around both. The safe zone is not a limit on your design. It is the part that survives every screen.</p>
    `,
  },
  {
    slug: 'youtube-title-length-and-thumbnail-preview-guide',
    title: 'YouTube Title Length: How Long Your Title Should Be',
    description:
      'How the 100 character YouTube title limit works in practice, what viewers really see, and how to preview your title with your thumbnail.',
    date: '2026-12-03',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['youtube', 'titles', 'preview', 'seo'],
    readMinutes: 4,
    toolHref: '/tools/youtube-title-thumbnail-preview/',
    toolName: 'YouTube Title & Thumbnail Previewer',
    bodyHtml: `
      <h2>The hard limit and the real limit</h2>
      <p>YouTube allows up to <strong>100 characters</strong> in a title. That is the hard limit. The real limit is much shorter, because viewers see your title in a small card next to your thumbnail.</p>
      <p>On a desktop feed, about <strong>60 to 70 characters</strong> show before the text is cut. On a phone, sometimes only <strong>40 to 50 characters</strong> show. Anything after that is hidden behind an ellipsis.</p>
      <ul>
        <li>Goal 1: the main idea fits in the first 40 characters.</li>
        <li>Goal 2: the full title stays under 70 characters.</li>
        <li>Goal 3: the title and thumbnail say different things, not the same thing twice.</li>
      </ul>

      <h2>Front load the value</h2>
      <p>Put the most useful words first. A viewer scanning a feed reads the start of the line, not the end. Compare "How to Fix Blurry Photos in 3 Minutes" with "In This Video I Will Show You How to Fix Blurry Photos". The first one works in a phone feed. The second one wastes the visible space.</p>
      <p>Good openings are specific: a number, a result, a problem, or a name. Weak openings are vague: "This", "My", "New video about".</p>

      <h2>Do not repeat the thumbnail</h2>
      <p>If the thumbnail says "3 MINUTES", the title does not need to say it again. Use the title to add context the image cannot show. Image plus title together should tell one clear story.</p>

      <h2>Preview the pair together</h2>
      <p>Use the <a href="/tools/youtube-title-thumbnail-preview/">YouTube Title &amp; Thumbnail Previewer</a> to see your title and image as a real feed card. Check it at desktop width and at phone width. If the important word is hidden, shorten the title.</p>
      <p>Your thumbnail should be <strong>1280 by 720 pixels</strong> before you preview it. If the file is heavy, shrink it with our <a href="/compressor/">image compressor</a> so the preview loads fast and matches what viewers will see.</p>

      <h2>A quick checklist</h2>
      <ul>
        <li>Main idea inside the first 40 characters.</li>
        <li>No clickbait that the video does not deliver.</li>
        <li>No all caps. It looks like shouting.</li>
        <li>No more than one punctuation mark in a row.</li>
        <li>Title and thumbnail do not repeat the same words.</li>
      </ul>
      <p>Write the title after you see the thumbnail, not before. The two pieces work as one unit, and the preview shows you when they clash.</p>
    `,
  },
  {
    slug: 'youtube-shorts-safe-zone-dimensions-guide',
    title: 'YouTube Shorts Safe Zone: The 1080x1920 Layout Explained',
    description:
      'The exact YouTube Shorts size, plus the top, bottom, and right areas covered by buttons and captions, so your text stays visible.',
    date: '2026-12-03',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['youtube shorts', 'safe zone', 'vertical video', 'design'],
    readMinutes: 5,
    toolHref: '/tools/youtube-shorts-safe-zone/',
    toolName: 'YouTube Shorts Safe Zone Overlay',
    bodyHtml: `
      <h2>The canvas size</h2>
      <p>Shoot and edit YouTube Shorts at <strong>1080 by 1920 pixels</strong>. That is a 9:16 vertical frame. Keep the aspect ratio exact. A frame that is 1080 by 1920 will fill the phone screen with no black bars.</p>
      <p>You can export at 720 by 1280 if you need a smaller file, but the shape must stay 9:16.</p>

      <h2>Where the interface sits</h2>
      <p>Shorts has buttons and text on top of your video. These areas hide your content:</p>
      <ul>
        <li>Top strip: about <strong>150 pixels</strong> for the camera and search icons.</li>
        <li>Right column: about <strong>180 pixels</strong> wide for like, comment, share, and more.</li>
        <li>Bottom area: about <strong>380 pixels</strong> for the channel name, caption, and sound label.</li>
      </ul>
      <p>Subtract those from 1080 by 1920 and your usable box is roughly <strong>900 by 1390 pixels</strong>, placed slightly left of center and a little above the middle.</p>

      <h2>Plan for captions</h2>
      <p>Most viewers watch Shorts with sound off, so captions matter. Place burned-in captions above the bottom 380 pixels. Keep them inside the 900 pixel width so the right column does not cover the ends of lines.</p>
      <ul>
        <li>Caption text height: at least 60 pixels.</li>
        <li>Line length: 2 to 4 words per line for fast reading.</li>
        <li>Contrast: light text on dark background or dark text on light.</li>
        <li>Do not place captions over a busy moving area.</li>
      </ul>

      <h2>Check the overlay</h2>
      <p>Load a frame into the <a href="/tools/youtube-shorts-safe-zone/">YouTube Shorts Safe Zone Overlay</a>. It shows the top, right, and bottom blocked areas on your actual frame. Move your subject or text until nothing important sits under a button.</p>
      <p>Test the first frame and the last frame. Many creators check only the start and then lose text at the end.</p>

      <h2>Keep the file small</h2>
      <p>Vertical video files get large quickly. A heavy thumbnail or cover image can slow your upload and look blocky. Use our <a href="/compressor/">image compressor</a> on the cover frame before you upload it.</p>
      <p>One clear subject in the middle, captions above the bottom strip, and nothing under the right buttons. That layout works on every phone that shows Shorts.</p>
    `,
  },
  {
    slug: 'instagram-reels-safe-zone-organic-vs-ads-guide',
    title: 'Instagram Reels Safe Zone: Organic Posts vs Paid Ads',
    description:
      'The 1080x1920 Reels size, the safe zone for normal posts, and the extra space ads need for the call to action and profile row.',
    date: '2026-12-03',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['instagram', 'reels', 'safe zone', 'ads'],
    readMinutes: 5,
    toolHref: '/tools/instagram-reels-safe-zone/',
    toolName: 'Instagram Reels Safe Zone Checker',
    bodyHtml: `
      <h2>One size for all Reels</h2>
      <p>Create Reels at <strong>1080 by 1920 pixels</strong>, a 9:16 vertical frame. This size fills the phone screen and also crops cleanly for the profile grid, which uses a square <strong>1080 by 1080 pixel</strong> center crop.</p>
      <p>Keep the main subject near the middle so the square crop still looks right.</p>

      <h2>Organic Reels safe zone</h2>
      <p>A normal Reel shows interface elements over your video. Plan around them:</p>
      <ul>
        <li>Top: about <strong>130 pixels</strong> for the status area and camera icons.</li>
        <li>Right: about <strong>170 pixels</strong> for like, comment, share, and save.</li>
        <li>Bottom: about <strong>420 pixels</strong> for the username, caption, music, and the scroll hint.</li>
      </ul>
      <p>That leaves a usable box of about <strong>900 by 1370 pixels</strong>. Place faces, product shots, and text inside it.</p>

      <h2>Paid ads need more room</h2>
      <p>A paid Reel ad adds a call to action button, a headline, and sometimes a profile row. The bottom space grows to roughly <strong>520 pixels</strong>. The right column can grow a little as well.</p>
      <ul>
        <li>Organic: keep the bottom 420 pixels clear.</li>
        <li>Paid ad: keep the bottom 520 pixels clear.</li>
        <li>Ads: keep the top 170 pixels clear for the sponsored label.</li>
        <li>Never place your own button look-alike near a real ad button.</li>
      </ul>
      <p>If one video will run both ways, design for the ad layout first. The organic version will then have extra room, which is safe.</p>

      <h2>Text and captions</h2>
      <p>Use text at least <strong>64 pixels</strong> tall. Keep lines short. Place captions above the bottom blocked area, not inside it. Contrast matters more than style: thin light text on a bright sky disappears.</p>

      <h2>Check both versions</h2>
      <p>Open the <a href="/tools/instagram-reels-safe-zone/">Instagram Reels Safe Zone Checker</a> and switch between the organic and ad overlays on the same frame. Anything covered in the ad view must move.</p>
      <p>Before upload, shrink the cover image with our <a href="/compressor/">image compressor</a>. A smaller file uploads faster, and the safe zone layout does not change.</p>
    `,
  },
  {
    slug: 'youtube-banner-safe-area-sizes-guide',
    title: 'YouTube Banner Size and Safe Area: What Fits on Every Screen',
    description:
      'The 2560x1440 YouTube banner size, the 1546x423 safe area for text and logo, and why the edges of your artwork get cropped.',
    date: '2026-12-03',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['youtube', 'channel art', 'banner', 'safe area'],
    readMinutes: 4,
    toolHref: '/tools/youtube-banner-safe-area/',
    toolName: 'YouTube Banner Safe Area Checker',
    bodyHtml: `
      <h2>The full banner size</h2>
      <p>Upload channel art at <strong>2560 by 1440 pixels</strong>. The minimum accepted size is <strong>2048 by 1152 pixels</strong> and the file must stay under <strong>6 MB</strong>. Use JPG or PNG.</p>
      <p>That is a 16:9 canvas, but almost no screen shows all of it at once.</p>

      <h2>Why the edges disappear</h2>
      <p>YouTube crops your banner differently on a phone, a tablet, a desktop, and a TV. The TV shows the widest view. A phone shows a narrow strip in the middle. If your logo sits near the left edge, phone viewers never see it.</p>

      <h2>The safe area</h2>
      <p>Keep every word and your logo inside the central <strong>1546 by 423 pixels</strong>. This box is centered on the 2560 by 1440 canvas. It is the only region guaranteed to show on all devices.</p>
      <ul>
        <li>Canvas: 2560 by 1440 pixels.</li>
        <li>Safe area: 1546 by 423 pixels, centered.</li>
        <li>Left and right margin outside the safe area: 507 pixels each side.</li>
        <li>Top and bottom margin outside the safe area: 508 pixels each.</li>
      </ul>
      <p>Put the channel name, tagline, upload schedule, and logo inside the safe area. Use the outer space for background texture, color, or pattern only.</p>

      <h2>Design the background separately</h2>
      <p>Treat the banner as two layers. Layer one is a background that fills 2560 by 1440 and still looks fine when cropped to a narrow strip. Layer two is the message inside 1546 by 423. This way a crop never hurts you.</p>
      <p>Avoid small text anywhere outside the safe area. It will be cut on some screens and unreadable on others.</p>

      <h2>Check it before upload</h2>
      <p>Use the <a href="/tools/youtube-banner-safe-area/">YouTube Banner Safe Area Checker</a>. It draws the 1546 by 423 box and shows how the crop looks on phone, desktop, and TV shapes. If your logo falls outside the box, move it in.</p>
      <p>Banners are large files. Run the final image through our <a href="/compressor/">image compressor</a> to get under 6 MB without visible loss, then check the safe area one more time.</p>
      <p>Simple wins here: one logo, one short line, one clear background. Everything else belongs in the about section, not the banner.</p>
    `,
  },
];

export function getCreatorBlogPost(slug: string): CreatorBlogPost | undefined {
  return CREATOR_BLOG_POSTS.find((post) => post.slug === slug);
}
