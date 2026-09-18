# Content migration

Source: https://www.teplogas1.ru/ — captured 6 September 2026.

- 894 available content pages imported, including the linked archive and sitemap.
- 886 searchable catalogue entries (the legacy access-denied page is excluded).
- 1757 source image/document files retained locally, including 381 PDF documents.
- 1,337 distinct images referenced by the rebuilt pages at validation time.
- Original URLs are preserved, including mixed-case paths and nested model paths.
- Original model numbers, technical specifications, published prices, service contacts and descriptions are retained.
- All rebuilt page links and local images are checked against the production output.

## Repairs

Legacy links missing `.php` and an incorrect uppercase QAD36 link were corrected to their existing pages. Old numeric Baxi links now point to the matching SSB31 actuator and VXP45 valve pages. Missing Mizudo model links point to the corresponding one-circuit or two-circuit product family. Three broken image URLs were recovered by correcting filename case or whitespace. Old image HTML links that were actually model-page aliases are now proper catalogue navigation.

## Unavailable source content

The source search endpoint returned HTTP 500 and is replaced by a new local catalogue search. Five source images were unavailable (three on an expired Siemens host and two malformed SINAMICS paths); they are represented by a neutral caption rather than broken images. One SAPHIR PDF returned HTTP 404; the catalogue asks visitors to request that document from a specialist.

Some manufacturer pages on the original website contained no descriptive text. Their available navigation is preserved; where no detail exists, visitors are directed to company contacts. No specifications or stock claims were invented to fill these gaps.

Published prices and historical statements are carried over from the source, whose entries have different ages. Product pages direct visitors to confirm current pricing, availability and compatibility with the company. External third-party links remain external and were not exhaustively audited.

## Verification

The production build and TypeScript-aware lint pass. Every imported page was checked for an HTML heading, Russian language, metadata, an accessible main target, valid internal links, local image files and removal of executable legacy markup. Model and Russian-language searches were checked against the catalogue index. During the September 18 production migration, desktop and narrow mobile layouts, the mobile menu, catalogue navigation and interactive search were checked in the browser.

## Masterhost migration — 18 September 2026

The visible brand is now **ТеплоГазАвтоматика**, including the logo, page copy, titles and search index. Canonical links, robots and sitemap use the client's production domain. A separate static Apache package preserves the original public routes, with HTTPS and www redirects tested against Masterhost's actual TLS termination before cutover.

The current MODx database was audited alongside live pages. All published non-system resource aliases are represented by the migrated catalogue. The extra CMS resources are its home alias, sitemap, old search and error pages. The old search is redirected to the React catalogue. Original public document/image URLs and search-engine verification files are additionally carried forward from the hosting account, while the old CMS remains in a private rollback directory.

All 894 public page routes were checked after deployment for HTTP status, branding and canonical URL. The package generator detects directory-case differences introduced by Windows builds and emits exact Apache aliases; this preserves the legacy lowercase `/zm-20/14-064414.php` path alongside uppercase `ZM-20` paths on Linux. HTTPS redirects, 404 handling, interactive catalogue search, a product page's images, original PDF downloads and verification files passed live checks. The deployed release includes 3,424 preserved legacy image/document files in addition to the React assets.

The source inventory, original URLs, local asset mapping and precise unavailable-resource list are in `content/source-inventory.json`. Editable page content is in `content/pages.json`.
