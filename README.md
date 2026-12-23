# ScarlettChen2118 — Portfolio starter

A bilingual (English / Chinese) editorial portfolio starter built with plain HTML, CSS and JavaScript. It can be hosted on GitHub Pages without a build step.

## Preview locally
Open `index.html` in a browser. For best results, use a local static server (for example VS Code Live Server).

## Add or edit projects
Open `projects.js`. Each project is an object with:
- `id`: archive number
- `slug`: URL identifier
- `title` / `titleZh`: English and Chinese title
- `category` / `categoryZh`: project discipline
- `year`: year
- `summary` / `summaryZh`: short description
- `cover`: image path, for example `assets/project-01-cover.jpg`
- `tone`: `sand`, `stone`, or `olive` (placeholder background)

To add a project, copy one object in `window.PROJECTS` and change its fields. Put images in `assets/` and set `cover` to the relative path.

## Add project imagery and video
- Optimize large images before adding them; use WebP or AVIF where practical.
- Put image files in `assets/`, then add their paths to `cover`.
- Embed video using a YouTube or Vimeo embed URL when expanding the project detail template. Avoid committing large video files to this repository.

## Publish with GitHub Pages
1. Create a **public** GitHub repository named `scarlettchen2118` (or another name).
2. Upload the contents of this folder to the repository root (the files should include `index.html` at the top level).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. GitHub will provide a public URL. It may take a few minutes to deploy.

## Important
This is a first visual prototype, not a finished portfolio. Replace the sample project copy and placeholder covers with your real work. Update `hello@example.com` in `index.html` to your contact email. GitHub Pages is static hosting: there is no private admin panel or database. Keep this repository public if using GitHub Pages on a free GitHub plan.


## Editorial preview update

This revision introduces a cooler fashion-editorial direction:
- Porcelain White (`#F5F6F3`) as the main canvas
- PANTONE 14-4812 Aqua Splash as a restrained accent (the on-screen hex is an approximation)
- Soft Charcoal typography, generous whitespace, and a more editorial hero composition

The sample projects and abstract covers are still placeholders. Replace them with your own project imagery and final copy before treating the portfolio as complete. The contact address is still `hello@example.com` and should be updated.

## Visual direction update
The current preview uses a minimal, image-led editorial layout inspired by contemporary fragrance and design storefronts: compact announcement bar, restrained navigation, oversized sans-serif typography, generous whitespace, large still-life hero image, and clean project merchandising-style grids. The palette remains Porcelain White with restrained Aqua Splash digital accents and Soft Charcoal text.

Fonts: Manrope for display typography and DM Sans for body/UI. Both are loaded from Google Fonts; local system fallbacks are provided.


## Storefront-inspired update
This version borrows the structure of a contemporary fragrance storefront for portfolio use: announcement strip, compact global navigation, collection-led hero, featured project cards, category browsing, editorial campaign panel, creator profile and multi-column footer. Project cards are portfolio entries, not purchasable products.

Typography has been simplified to a neutral Helvetica/Arial grotesk system stack. The previous Manrope/DM Sans display pairing and oversized tight-tracked display styling have been removed. The original porcelain-white / aqua / charcoal palette remains.
