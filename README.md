# Deonix

Website for Deonix, a digital services studio offering data analysis, web design, graphic design, custom project development, social media advertising and data-driven consultancy.

The live site is a plain HTML, CSS and JavaScript site in the `deonix-site` folder. It has no build step.

## Project structure

```
deonix-site/
  index.html     Page content and text
  styles.css     Design: fonts, colours and layout
  script.js      Enquiry form (builds a copyable project brief)
wrangler.jsonc   Cloudflare deployment settings
CNAME            Custom domain
app/             Next.js starter files (not used by the live site)
```

## Preview locally

Open `deonix-site/index.html` in your browser.

To preview with a local server instead, run this from the project root:

```
npx serve deonix-site
```

## Customising

- **Text and labels:** edit `deonix-site/index.html`.
- **Fonts:** change `--f-display` (headings) and `--f-body` (text) at the top of `deonix-site/styles.css`, then update the Google Fonts `<link>` near the top of `index.html` to load the same fonts.
- **Colours:** every colour is a variable at the top of `styles.css`. Changing a value there updates the whole site.
- **Contact email:** replace `hello@deonix.example` in `index.html` (it appears twice) with the real address.

## Enquiry form

The form builds a project brief that the visitor copies and emails to you. It does not send anything on its own, so it works on any static host. To receive enquiries automatically, connect the form to a form service or your own backend and replace the submit handler in `script.js`.

## Deploying

The site is deployed to Cloudflare with Wrangler. `wrangler.jsonc` points at the `deonix-site` folder, so no build command is needed.

```
npx wrangler login
npx wrangler deploy
```

If the project is connected to Git in the Cloudflare dashboard, set the build command to empty and the output directory to `deonix-site`, so the host does not run `npm run build`.

## About the Next.js files

This repository was started from `create-next-app`, and the `app` folder, `next.config.ts` and `package.json` are left over from that. The live site does not use them. They can be removed once you are sure you will not use Next.js.
