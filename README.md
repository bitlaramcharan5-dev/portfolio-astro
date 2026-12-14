# Ramcharan Bitla — Portfolio

A personal portfolio built with Astro and Tailwind CSS, based on the [Astro Aria template](https://github.com/miantiao-me/astro-aria). The template's MIT license is included in `LICENSE`.

## Run locally

Requires Node.js 18 or newer and pnpm.

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Astro. To create the production site:

```sh
pnpm build
pnpm preview
```

## Update your portfolio

- Edit `src/collections/projects.json` to change project names, descriptions, categories, URLs, and the six homepage highlights (`"featured": true`).
- Replace `public/assets/images/ramcharan.png` to change the portrait.
- Edit the pitch-deck folder link and contact number in `src/pages/index.astro`, `src/pages/projects.astro`, `src/pages/about.astro`, and `src/components/footer.astro` if they change.
- Update page links in `src/collections/menu.json`.

All project cards link to live project URLs. The pitch deck button opens the Google Drive folder supplied in the source portfolio PDF.
