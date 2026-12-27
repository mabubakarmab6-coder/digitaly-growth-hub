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
- Use the approved logo image (`logo` in `src/data/images.ts`) wherever the brand mark appears and never rebuild it as text, because the artwork must stay exact.
- Keep the Gems Gallery live URL in the shared work data and reuse it in the dedicated case study, because hosting changes must update links and structured data together.
- Keep one root-mounted inquiry provider that intercepts links marked `data-inquiry` (which fall back to `/contact#form`), and reuse its form on the Contact page, because every public CTA must open the same accessible form. `/start` is retired and redirects to `/contact`.
- Forward enquiries to Google Apps Script only inside the existing server submission pipeline, retaining stored rows and owner notifications and reusing submission IDs for unchanged retries, because browser CORS and partial delivery must not erase answers or duplicate local records.
- Keep page wording in `src/data`, page layouts in `src/pages`, shared pieces in `src/components/site`, and routes limited to loading, head tags and composition, because content edits must not touch design or integrations.
- Keep the inquiry form's questions, service choices, messages and delivery pipeline as they are unless the owner asks, because the owner approved them unchanged.
- Retire service routes by removing their listing/data/SEO entries and unwrapping contextual links, while preserving educational content and shared enquiry options; redirect mappings require explicit approval to avoid unrelated destinations.
- Keep the site's styles in `src/styles/site.css` under one palette (ink blue, white, pale blue, one yellow), because the design was approved as one uniform system.
- Serve website photography as WebP from `public/images/site`, listed with sizes in `src/data/images.ts`, and keep link previews as 1200×630 JPG files in `public/images/og`, because some apps cannot show WebP previews. Earlier preview files stay in place for links already shared.

- Retire article sections by deleting their route files and data and removing navigation, previews, and sitemap entries together, because removed articles must return real 404 responses without dangling links.
- Keep the Insights overview and un-nested article reader as separate leaf routes backed by shared article data, because listing and reading pages require independent metadata and must not render over one another.
- Build the sitemap and llms.txt from `src/lib/public-pages.ts` and use only page-specific content dates for lastmod, omitting unknown dates, because shared build or fallback dates misrepresent freshness.
- Keep `public/robots.txt` as a named allowlist of search, social-preview and AI agents with a default deny and one Sitemap line for digitalymarket.com, and mirror the same agent list in the personal site's robots.txt, because unlisted crawlers (including link-preview bots) are otherwise blocked and both sites should follow one crawler policy.
- Build every page's title, canonical, link preview and structured data with `pageHead` in `src/lib/seo.ts`, with stable organization and author IDs, and mark up only what visitors can see, because crawlers should connect existing public entities without invented credentials or business facts.
- Keep the founder page as the bridge to the founder's personal site (mabubakar.digitalymarket.com), with its URLs and schema IDs in `src/data/founder.ts` and its questions in `src/data/faqs.ts`, because the page and ProfilePage/Person/FAQPage schema must stay in agreement.
- Open header menus from the parent link by pointer hover, keyboard focus, or first touch, without arrow icons on desktop, because the owner approved that header.
- Describe each image in the alt text where it is used, and write only what the picture shows, because descriptions must not invent screenshots or outcomes.
- Keep the homepage location embed isolated in FooterLocation and omit external map loading on local or credential-bearing previews, because footer maps must not affect other pages or expose preview credentials.
- Keep `public/tracking.js` (cookie choice, Google Tag Manager loading, events) identical to `public/static/js/tracking.js` in the personal site project, load it only through the root shell script tag, and never pass names, emails or form answers to it, because both sites share one consent choice and one measurement contract (docs/TRACKING.md).
- Keep the phone number (`CONTACT_PHONE`, `WHATSAPP_URL`) only on the Jaipur page (`/digital-marketing-jaipur`), written out at its end and behind its WhatsApp buttons, and never link to that page from any other page, menu, footer or llms.txt, because the owner wants it reached only from search and directory listings. It stays in the sitemap.
- The Jaipur page is written in everyday Indian English (jewellery, enquiry) and has its own look in `src/styles/jaipur.css`. Its photos need the credits listed in `src/data/jaipur.ts`.
