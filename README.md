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
Use product kitsmith or envium and category demonstrations, tutorials or dev-vlogs. Missing or unrecognized categories default to tutorials (unless inferred from a native file folder). YouTube IDs or HTTPS watch/share URLs work if embedding is enabled. The privacy-enhanced YouTube embed loads only after the visitor clicks Play; the original YouTube link remains available. YouTube controls and terms apply.

For small self-hosted files, drop MP4 (H.264/AAC recommended), WebM or OGV into assets/videos/<product>/demonstrations/, assets/videos/<product>/tutorials/ or assets/videos/<product>/dev-vlogs/. Replace <product> with kitsmith or envium. Existing files directly under the product folder are still recognized as tutorials. They appear automatically in the site's playlist and native HTML5 player with browser controls. To customize title, description and order, use a JSON record with "file": "assets/videos/envium/tutorials/01-intro.mp4" instead of youtube. Listed records come first, then unlisted files in filename order. Use YouTube or dedicated video hosting for large tutorials to avoid GitHub repository and Pages bandwidth limits.

## Product reviews
Edit products/kitsmith/reviews.json or products/envium/reviews.json. Both start empty; no sample reviews are published. The format below is an illustrative schema only:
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
Set products/store.json kitsmith to the verified HTTPS product listing (Unity Asset Store, itch.io or another storefront). Until then the Buy Now button uses a Unity Asset Store search link. Leave envium null until early access terms and distribution are ready; update the early-access status and copy when opening sales. This site does not process payments or host paid downloads.

## Deployment
Keep the front matter in media-index.json so Jekyll generates the file listing. If Jekyll is bypassed, the public tree fallback requires no credentials. Only committed media is listed, and it is public.
