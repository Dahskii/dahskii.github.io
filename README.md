# Incline Studio website

Static GitHub Pages site. Main branch holds the website; CNAME is unchanged.

## Structure
- / : studio homepage
- /products/kitsmith/ : released product
- /products/kitsmith/documentation.html : original complete 13-section guide
- /products/envium/ : development showcase and roadmap
- /tutorials/ : video library
- /support/ : contact and support
- assets/css/site.css and assets/js/site.js : shared design and media logic

## Add screenshots (no HTML edits)
Drop PNG, JPG, JPEG, WebP, GIF or AVIF into assets/screenshots/kitsmith/ or assets/screenshots/envium/ and commit to main. The deployed Jekyll media-index.json lists the files automatically; a public GitHub tree API fallback works if Jekyll is bypassed (anonymous rate limits apply). Filenames become captions; prefix with 01-, 02-, etc. for ordering. Images open full size in a new tab. Do not commit private images.

## Add tutorials
Edit tutorials/videos.json, initially an empty array. Example (replace the ID):
```json
[
  {
    "product": "envium",
    "title": "Getting started",
    "description": "A walkthrough of the generation workflow.",
    "youtube": "REPLACE_WITH_REAL_YOUTUBE_ID"
  }
]
```
Use product kitsmith or envium. YouTube IDs or HTTPS watch/share URLs work if embedding is enabled. The privacy-enhanced YouTube embed loads only after the visitor clicks Play; the original YouTube link remains available. YouTube controls and terms apply.

For small self-hosted files, drop MP4 (H.264/AAC recommended), WebM or OGV into assets/videos/kitsmith/ or assets/videos/envium/. They appear automatically in the site's playlist and native HTML5 player with browser controls. To customize title, description and order, use a JSON record with "file": "assets/videos/envium/01-intro.mp4" instead of youtube. Listed records come first, then unlisted files in filename order. Use YouTube or dedicated video hosting for large tutorials to avoid GitHub repository and Pages bandwidth limits.

## Purchase links
Set products/store.json kitsmith to the verified HTTPS product listing (Unity Asset Store, itch.io or another storefront). Until then the Buy Now button uses a Unity Asset Store search link. Leave envium null until early access terms and distribution are ready; update the early-access status and copy when opening sales. This site does not process payments or host paid downloads.

## Deployment
Keep the front matter in media-index.json so Jekyll generates the file listing. If Jekyll is bypassed, the public tree fallback requires no credentials. Only committed media is listed, and it is public.
