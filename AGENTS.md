<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep `/services/GEO` as the canonical GEO service URL and use it for every internal link, because TanStack Router treats case-only route variants as conflicting matches.
- Use the losslessly cropped approved asset only for the header placement of BrandLogo, retaining the original for other placements, because header visibility corrections must not alter footer branding or redesign artwork.
- Keep the Gems Gallery live URL in the shared work data and reuse it in the dedicated case study, because hosting changes must update links and structured data together.
- Keep one root-mounted inquiry provider that intercepts `/start` fallback links, because every public CTA must open the same accessible inquiry dialog.
- Forward enquiries to Google Apps Script only inside the existing server submission pipeline, retaining stored rows and owner notifications and reusing submission IDs for unchanged retries, because browser CORS and partial delivery must not erase answers or duplicate local records.
- Keep the dedicated Paid Marketing content in its own data module and page component composed within the existing route shell, because its approved narrative differs from generic service templates without requiring shared design or integration changes.
- Keep Web Creation's illustrative HTML mockups and scoped styles in page-specific modules within the existing route shell, because its visual narrative must not alter shared site branding or enquiry behavior.
- Retire service routes by removing their listing/data/SEO entries and unwrapping contextual links, while preserving educational content and shared enquiry options; redirect mappings require explicit approval to avoid unrelated destinations.
- Keep immersive homepage presentation scoped through the homepage shell class and use shared portfolio records for its work preview, because visual redesigns must not change unrelated reading layouts or duplicate project facts.
- Serve website photography and approved logos through WebP asset pointers, keep shared editorial URLs in one data module, and retain PNG favicon/JPEG social-preview compatibility copies and original CDN pointers, because image optimization must preserve artwork and earlier deployments.

- Retire article sections by deleting their route files and data and removing navigation, previews, and sitemap entries together, because removed articles must return real 404 responses without dangling links.
- Keep the Insights overview and un-nested article reader as separate leaf routes backed by shared article data, because listing and reading pages require independent metadata and must not render over one another.
- Preserve the existing public sitemap generator and use only page-specific content dates for lastmod, omitting unknown dates, because shared build or fallback dates misrepresent freshness.
- Keep `public/robots.txt` as a named allowlist of search, social-preview and AI agents with a default deny and one Sitemap line for digitalymarket.com, and mirror the same agent list in the personal site's robots.txt, because unlisted crawlers (including link-preview bots) are otherwise blocked and both sites should follow one crawler policy.
- Use stable canonical organization and author IDs consistently across homepage, founder and article schema, because crawlers should connect existing public entities without inventing credentials or business facts.
- Keep the founder page as the bridge to the founder's personal site (mabubakar.digitalymarket.com), with its URLs, schema IDs, links and FAQ in `src/data/founder.ts`, because the page, footer link and ProfilePage/Person/FAQPage schema must stay in agreement.
- Apply heading capitalization in the global heading-only CSS rule, including nested accents and overrides of uppercase utilities, because dynamic headings must stay consistent without changing shared data, brands, or body copy.
- Style the shared header with global font/color tokens independently of its page shell; open populated menus from the parent link by pointer hover, keyboard focus, or first touch without separate dropdown buttons, because all headers must stay consistent and accessible.
- Keep editorial image descriptions with shared editorial assets and project image descriptions in shared work records, because repeated placements must describe the same visible subject without inventing screenshots or outcomes.
- Keep the homepage location embed isolated in FooterLocation and omit external map loading on local or credential-bearing previews, because footer maps must not affect other pages or expose preview credentials.
- Keep `public/tracking.js` (cookie choice, Google Tag Manager loading, events) identical to `public/static/js/tracking.js` in the personal site project, load it only through the root shell script tag, and never pass names, emails or form answers to it, because both sites share one consent choice and one measurement contract (docs/TRACKING.md).
