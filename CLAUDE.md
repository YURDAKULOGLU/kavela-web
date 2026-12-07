# Kavela: website

The website of this piece, in its own git repository. It is shown in public as the studio's work.
A customer of this business should find what they came for and get in touch; a person who runs a
business like this one should open it on their phone and want the same for theirs. `CLAUDE.md` is
this same file.

The whole job is yours: the idea, the design, the stack, the build and the finishing. Below is
what you have. Read what each tool can do, in full, before you start. Then finish the site so that
it impresses.

## What you have

- `../piece.yaml`: the record of the business: brand, identity, facts. `python ../studio.py brief`
  prints it.
- This folder holds nothing but this map: the stack is yours. Node 22 and pnpm are installed
  (Node 22 is under `nvm`; put its folder first on PATH for a command instead of switching
  versions).
- `python ../studio.py media ...`: pictures and video into `../media/`: image generation, stock
  search, cutout, upscale, grade, web copies, clips; each file's origin is recorded. The Higgsfield
  connector, when the session has it: image and video generation, image-to-video.
- `python ../studio.py shelf sheet "<need>" --surface site`: ready parts with previews
  (components, motion mechanisms); `shelf add <id>` takes one.
- `Sablonlar/product_templates/website/src/capabilities/` (from the Ajans root): working code to
  take: WhatsApp lead with a prefilled message, before/after, map and hours, Google reviews,
  analytics, guide search.
- `python Araclar/website_evidence_capture/main.py --action mirror --url <url>` (from the Ajans
  root): a local copy of any live site, with its code.
- A browser (Playwright) to look at any site, and at your own at any width.
- `python ../studio.py show --url <where your site is served>`: records the site at 1440 and 390
  and builds the page the owner opens.

## Lines that hold

The business is invented, so it uses no real business's name, logo, address, phone, reviews or
customers, and no readable number plate of a real car. When it is shown in public it says that the
business is invented.

Portfolio work is always live (owner decision). This repository goes to GitHub under the owner's
account (`gh` is signed in), and the showcase site serves it under
`https://yurdakul.net.tr/<slug>/`: the showcase repository `yurdakul-net-tr` pins each site as a
submodule under `satellites/`, runs the site's `npm run build:preview`, checks the output and
copies it into its own build; a push to this site's main reaches the live site through that
(`scripts/build-profiles.mjs`, `scripts/verify-profile-preview.mjs` and `REPOSITORY_SYNC.md` on
that repository's main branch say what a site must provide). The local checkout of the showcase at
`Isletmeler/Yurdakul_Studio/Urunler/apps/web` holds someone's unfinished work: read the showcase
from `origin/main` or a fresh clone.

Secrets never enter the repository.
