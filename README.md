# Kiddies HomeLab Online Academy

A static Nuxt marketing website for online Mathematics and English tutoring. The home page includes programme information and an enquiry form that opens WhatsApp. The site has no submission storage or backend.

## Getting started

Use Node.js 24 and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Nuxt. To check and generate the site, run

```sh
npm run typecheck
npm run lint
npm run generate
npm run preview
```

The static output is in `.output/public`.

After generating, run `npm run check:browser` for responsive, keyboard and enquiry checks. Run `npm run check:lighthouse` for the mobile Lighthouse report in `.output/lighthouse-mobile.json`. Both use a local Chromium browser. Set `CHROME_PATH` to its executable if Edge is unavailable at the default Windows location.

## Configuration

Copy `.env.example` to `.env` for local development. Set the following values in your build environment for deployment. Static sites embed these values at generation time, so regenerate after changing them.

| Variable | Purpose |
| --- | --- |
| `NUXT_PUBLIC_SITE_URL` | Full public origin, such as the production domain, without a trailing slash |
| `NUXT_PUBLIC_SITE_NAME` | Academy name used in page metadata |
| `NUXT_PUBLIC_WHATSAPP_NUMBER` | International number with country code, using digits only |
| `NUXT_PUBLIC_CONTACT_EMAIL` | Contact email |
| `NUXT_PUBLIC_INSTAGRAM_URL`, `NUXT_PUBLIC_FACEBOOK_URL`, `NUXT_PUBLIC_TIKTOK_URL` | Full social profile URLs |
| `NUXT_PUBLIC_DEVELOPER_INSTAGRAM_URL`, `NUXT_PUBLIC_DEVELOPER_EMAIL`, `NUXT_PUBLIC_DEVELOPER_LINKEDIN_URL`, `NUXT_PUBLIC_DEVELOPER_TWITTER_URL` | Optional contact links shown in the developer credit panel |
| `NUXT_PUBLIC_GTM_ID`, `NUXT_PUBLIC_GA4_ID`, `NUXT_PUBLIC_META_PIXEL_ID` | Optional analytics IDs. GTM is set to the supplied container ID by default. |
| `NUXT_PUBLIC_SHOW_FEES` | Set to `true` to display the fees content |
| `NUXT_PUBLIC_SEARCH_CONSOLE_VERIFICATION` | Optional Google verification token |

Empty contact settings are hidden. Without a WhatsApp number, chat links lead to the enquiry section and the form explains that contact setup is pending. No enquiry is sent or stored.

The build uses `https://example.invalid` in generated SEO files until a site URL is supplied. Set the real URL before publishing.

Edit copy, programmes, placeholders and image paths in `app/content/site.ts`. Replace image paths with licensed assets in `public` and supply accurate alternative text. The design uses labelled image slots until approved images are available. Update the logo component and asset generator if the brand changes. Run `npm run assets` to regenerate the PNG icons and social image.

## Enquiries and form services

The form validates the entered details, builds a prefilled WhatsApp message and opens it in a new tab. A visible link remains available if the browser blocks the tab. Parents must press send in WhatsApp.

To use Google Forms or another form service, replace `submitEnquiry()` in `app/composables/useWhatsApp.ts` and update the form’s success and error messages to match the new delivery method. Configure the service’s actual field identifiers and submission URL first. The current implementation does not collect submissions.

## Analytics

Google Tag Manager, GA4 and Meta Pixel scripts load only after the visitor accepts the consent prompt. The supplied GTM container ID is configured by default. The visitor’s choice is saved in local storage. Events include WhatsApp clicks, enrolment clicks, form start, programme enquiries and WhatsApp submission. The form’s personal details are not included in analytics events.

## Static deployment

Set the public site URL and other settings in the host’s build environment. Use `npm run generate` as the build command and `.output/public` as the output directory on Netlify or Cloudflare Pages. On Vercel, select the Nuxt preset and configure the same generation command and output directory for a static deployment. Serve the generated 404 page for missing paths.

Before launch, replace the items in [CLIENT-CONFIRMATIONS.md](CLIENT-CONFIRMATIONS.md), set the production URL and verify the sitemap and metadata against the deployed domain. Check the final structured data with Google’s Rich Results Test and the Schema.org validator.
