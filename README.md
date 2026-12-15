# HVAC demo: Calloway & Frost Heating and Air

A five-page portfolio concept by Rivalto Media. The business is fictional.
Plain HTML, CSS and JavaScript. Nothing to install: open `index.html` in a browser.

## Rebrand it for a client

1. **Open `settings.js`.** It holds the business name, phone, email, hours, service cities, brand colors and plan prices. Save it and refresh, and every page updates.
2. **Edit the wording.** Service descriptions, questions and plan details are written directly in each `.html` page.
3. **Swap the photos.** Files are in `images/`. Most photos have versions 700, 1200 and 1800 pixels wide. Keep the same file names and you won't need to change any code.

The header and footer are repeated on all five pages, so a menu change has to be made in each one.

## Before a real client goes live

- [ ] Set `demo: false` in `settings.js`. This hides the fictional-business notices.
- [ ] Delete `<meta name="robots" content="noindex, nofollow">` from all five pages, so search engines can list the site.
- [ ] Find and replace the sample name, phone and email in the `.html` files too. Link previews and some search engines read those before `settings.js` runs.
- [ ] Change the `og:url` and `og:image` lines on each page to the new web address. They control the preview people see when the link is shared, and currently point to `hvac.rivaltomedia.com`. Replace `images/share.jpg` too, because it shows this demo's home page (1200 x 630 pixels).
- [ ] **Connect the request form.** It doesn't send anything yet, even with demo mode off. It needs a form service or the client's booking system.
- [ ] Add the client's real license, insurance and review links to the About page. That table only shows in demo mode, so remove `data-demo` from its section.
- [ ] Have the client confirm every promise, price, discount and technical claim.


## Put it online (Cloudflare)

This demo is published by Cloudflare from its GitHub repository, at **https://hvac.rivaltomedia.com/**. The repository can be private: Cloudflare reads it directly.

- `wrangler.jsonc` holds the Cloudflare settings. The Worker is named `hvac-demo`, and the name must match the project in the Cloudflare dashboard.
- `.assetsignore` keeps the README, notes and settings files from being published as web pages.

To set it up:
1. Upload everything inside this folder to the repository (Ctrl + A, then drag in), and commit.
2. In Cloudflare, go to **Workers & Pages > Create application > Import a repository**. Pick the repository, name the project `hvac-demo`, leave the build command empty, and keep the deploy command as `npx wrangler deploy`.
3. When the deploy finishes, open the Worker, go to **Settings > Domains & Routes > Add > Custom domain**, and enter `hvac.rivaltomedia.com`.

After that, every commit to the repository updates the live demo.
