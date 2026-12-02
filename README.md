# CIV Communication — website source

A responsive, multi-page static website for CIV Communication. Built with HTML, CSS and vanilla JavaScript; no framework, package manager, build step or paid CMS required.

## Pages
- `index.html` — brand-led homepage and selected work
- `work.html` — portfolio index with working category filters
- `about.html` — positioning, process and capabilities
- `contact.html` — inquiry form

## Run locally
1. Extract this ZIP.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension (optional).
4. No `npm install` or build command is required.

## Before publishing — required edits
1. Search the whole project for `YOUR-DOMAIN` and replace it with the final HTTPS domain (without a trailing slash where used in canonical URLs).
2. Search for `YOUR_EMAIL@example.com` and replace it with the inbox that should receive inquiries. Update the visible email label as well.
3. In `contact.html`, update the form action `https://formsubmit.co/YOUR_EMAIL@example.com`. FormSubmit is a third-party form relay. On the first test submission, follow its email activation step. Test delivery and spam handling before launch; review its privacy terms for your use case.
4. Replace the illustrative portfolio entries and remote stock imagery with real project names, approved images, CIV's exact role, scope and verifiable outcomes. Do not present illustrative examples as completed client work.
5. Add a real Open Graph image at `assets/og-cover.jpg` (1200 × 630 recommended) and update the `og:image` URL.
6. Update contact details, social links and any legal/privacy information before launch.

## Portfolio filters
The Work page uses `data-filter` buttons and `data-category` values on project cards. To add a card, copy a `.project-card` element in `work.html` and set `data-category` to `strategy`, `brand`, `events` or `digital`.

## Deploy to Cloudflare Pages (free static hosting)
1. Push the extracted project folder to a GitHub repository.
2. In Cloudflare, create a Pages project connected to that repository.
3. Framework preset: `None`; build command: leave blank; build output directory: `/` (the repository root).
4. Deploy. Re-deploy after each Git push.
5. Add your custom domain in the Pages project only after DNS is ready. Keep HTTPS enabled.

Cloudflare dashboard labels and free-plan limits can change; follow the current dashboard instructions if they differ.

## SEO launch checklist
- Replace canonical and sitemap hostnames with the final domain.
- Verify the domain in Google Search Console and submit `/sitemap.xml`.
- Add a useful, unique page title and description if copy changes.
- Use descriptive alt text when adding images.
- Ensure every project page/link is real; remove any placeholder links/content.
- Indexing and ranking are not guaranteed by adding metadata alone.

## Technical notes
- No secrets or private API keys are included in browser code.
- Google Fonts and Unsplash-hosted imagery load from third parties; replace with self-hosted licensed assets if you need tighter privacy, reliability or performance control.
- Contact form submissions are handled by FormSubmit, not a private backend. Do not collect sensitive personal information through this form.
- Test mobile navigation, keyboard focus, form delivery, broken links, image loading and the final domain before launch.
