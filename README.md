# Incline Studio website

Static GitHub Pages site. Main branch holds the website; CNAME is unchanged.

## Structure
- / : studio homepage
- /products/gittools/ : free dual-engine GitTools product
- /products/gittools/documentation.html : GitTools guide
- /docs/ : documentation hub
- /products/kitsmith/ : shared Unity/Godot product and release status
- /products/kitsmith/documentation.html : Unity 1.5 web guide and Godot 1.0.0 PDF guides
- /products/tree-generator/ : upcoming standalone Unity URP Tree Generator ($24.99)
- /products/envium/ : development showcase and roadmap
- /tutorials/ : video library
- /support/ : contact and support
- assets/css/site.css and assets/js/site.js : shared design and media logic

## Add screenshots (no HTML edits)
Drop PNG, JPG, JPEG, WebP, GIF or AVIF into assets/screenshots/kitsmith/, assets/screenshots/envium/, assets/screenshots/gittools/ or assets/screenshots/tree-generator/ and commit to main. The deployed Jekyll media-index.json lists the files automatically; a public GitHub tree API fallback works if Jekyll is bypassed (anonymous rate limits apply). Filenames become captions; prefix with 01-, 02-, etc. for ordering. Images open full size in a new tab. Do not commit private images.

## Add videos: demonstrations, tutorials and development vlogs
Edit tutorials/videos.json, initially an empty array. Example (replace the ID):
```json
[
  {
    "product": "envium",
    "category": "tutorials",
    "title": "Getting started",
    "description": "A walkthrough of the generation workflow.",
    "youtube": "REPLACE_WITH_REAL_YOUTUBE_ID"
  }
]
```
Use product kitsmith, envium or gittools and category demonstrations, tutorials or dev-vlogs. Missing or unrecognized categories default to tutorials (unless inferred from a native file folder). YouTube IDs or HTTPS watch/share URLs work if embedding is enabled. The privacy-enhanced YouTube embed loads only after the visitor clicks Play; the original YouTube link remains available. YouTube controls and terms apply.

For small self-hosted files, drop MP4 (H.264/AAC recommended), WebM or OGV into assets/videos/<product>/demonstrations/, assets/videos/<product>/tutorials/ or assets/videos/<product>/dev-vlogs/. Replace <product> with kitsmith, envium or gittools. Existing files directly under the product folder are still recognized as tutorials. They appear automatically in the site's playlist and native HTML5 player with browser controls. To customize title, description and order, use a JSON record with "file": "assets/videos/envium/tutorials/01-intro.mp4" instead of youtube. Listed records come first, then unlisted files in filename order. Use YouTube or dedicated video hosting for large tutorials to avoid GitHub repository and Pages bandwidth limits.

## Product reviews
Edit products/kitsmith/reviews.json, products/envium/reviews.json or products/gittools/reviews.json. These start empty; no sample reviews are published. The format below is an illustrative schema only:
```json
{
  "marketplaceUrl": null,
  "reviews": [
    {
      "name": "Reviewer display name",
      "rating": 5,
      "title": "Optional title",
      "text": "Actual review text goes here",
      "date": "2026-12-01",
      "source": "Customer email or marketplace name",
      "url": null
    }
  ]
}
```
Name and text are required; rating (integer 1–5), title, date (YYYY-MM-DD), source and original HTTPS review URL are optional. Entries display in the JSON order. Use actual feedback with permission to republish, not fabricated reviews. Do not label reviews as verified purchases unless independently verified. Set marketplaceUrl to an actual product review page URL to enable the external link. Email submission uses the existing support address; review publication is manually moderated. There is no public database or automatic posting. Keep private contact details out of the public repository. Include critical feedback fairly; do not condition incentives on positive reviews.

## Purchase links
KitSmith is distributed through https://incline-studio.itch.io/kitsmith at $15 USD. The listing is shared by Unity and Godot; one purchase covers supported engine editions. Before each launch, update the homepage and product release-status copy only after the corresponding file is actually published. Unity 1.5 and Godot 1.0.0 were released December 13, 2026 and are described as available through the shared listing. Set products/store.json kitsmith to the current HTTPS listing URL and keep the direct HTML fallback link on the product page in sync. Leave envium null until early access terms and distribution are ready; update the early-access status and copy when opening sales. This site does not process payments or host paid downloads.

## Deployment
Keep the front matter in media-index.json so Jekyll generates the file listing. If Jekyll is bypassed, the public tree fallback requires no credentials. Only committed media is listed, and it is public.

## Incline GitTools launch
The public product page uses assets/images/gittools/showcase.webp and background.webp. The screenshot gallery groups ordered files by unity- or godot- filename prefix. Use the provided artwork ZIP to populate these paths before deploying.
Set gittools_unity and gittools_godot in products/store.json to verified public HTTPS package/listing URLs, and gittools_unity_source and gittools_godot_source to the public source URLs when the repositories are made public. Each null field remains hidden; the edition's pending-download note disappears when its package URL is configured. Do not link private repositories as public downloads.
The Unity and Godot guides are based on their v1.0.0 READMEs, changelogs, release verification records and editor interfaces. Update compatibility statements and release notes when additional testing is complete.

GitTools distribution is currently https://incline-studio.itch.io/incline-gittools for both editions. Source is included in downloads. Keep the separate GitHub source URLs null until public repositories are ready.

## KitSmith artwork
Place the approved artwork in assets/images/kitsmith/showcase.webp and assets/images/kitsmith/background.webp. Both are 1672 × 941 pixels. The homepage and KitSmith page share the showcase; the product hero uses the background. Keep promotional artwork separate from the real screenshot gallery. Upload screenshots and videos to the existing product media directories when available.

Media discovery requests a fresh deployed media index on each page load. If an expected gallery has no matches or the index is unavailable, the public GitHub tree is checked as a fallback. Spaces in filenames are URL-encoded automatically; no manual index edits or filename changes are needed.

## KitSmith guides and release media
Godot PDF guides are in assets/docs/kitsmith/. Add the finalized Unity PDF as `assets/docs/kitsmith/KitSmith_Unity_1.5_User_Guide.pdf` and link it from the Unity section of the documentation page once uploaded. The web guide is current for 1.5, including tested pipeline support, native and guarded atlas restrictions, and the automatic demo material converter. Add real screenshots with clear Unity/Godot names and videos through the existing media system. No video URLs have been invented. Keep earlier screenshot captions distinct from new release media.

## Conditional media visibility
Screenshot sections, individual engine galleries, video categories, product sections in the video library, and their navigation links are hidden until matching media exists. The site-wide Videos links appear when any valid video entry or native video file exists. Empty or unavailable media does not render placeholder cards; adding supported media automatically reveals its section on the next page load. Reviews and release notes are unaffected.

## Incline Tree Generator media
Place approved product artwork in `assets/images/tree-generator/showcase.webp` and `assets/images/tree-generator/background.webp`. The product hero displays the clickable showcase on the right and uses the background as full-width artwork, matching the KitSmith and GitTools pages. The homepage also accepts `cover.webp` and alternate image formats, and the optional `logo` image stays hidden when missing. Put real screenshots in `assets/screenshots/tree-generator/` with descriptive filenames (e.g. `01-editor-overview.png`); the gallery automatically lists supported images in filename order and hides itself until images exist. No manual HTML or media-index edits are needed after uploading. Keep purchase links disabled until itch.io release is confirmed.
