# Elijah “Elig” Griggs

Personal portfolio for an astrophysics student at NJIT, built with Astrofy.

## First-time setup

This project uses Astro, Tailwind CSS, and DaisyUI. They are listed in `package.json` and installed into this project; you do not need to install them globally.

1. Install [Node.js](https://nodejs.org/) if the `node` command is not available.
2. In VS Code, choose **File → Open Folder** and open this repository.
3. Open the integrated terminal with **Terminal → New Terminal**.
4. Install the package manager used by this project:

   ```powershell
   npm install --global pnpm@8.15.9
   ```

   If `pnpm` is still not recognized afterward, close and reopen the VS Code terminal.
5. Install this project's dependencies:

   ```powershell
   pnpm install
   ```

You only need to run `pnpm install` again if the project dependencies change or you are setting up the project on another computer.

## Preview your changes

Start the local development server from the VS Code terminal:

```powershell
pnpm dev
```

Open the local URL printed by the command, usually `http://localhost:4321`. Save your edits to see them update in the browser. Press **Ctrl+C** in the terminal to stop the server.

Before publishing, check that a production build succeeds:

```powershell
pnpm build
```

## What to edit

The site pages are written in `.astro` files. They look like HTML with a little JavaScript at the top.

| What you want to change | File |
| --- | --- |
| Homepage introduction and About section | [`src/pages/index.astro`](./src/pages/index.astro) |
| Projects page and its in-progress message | [`src/pages/projects.astro`](./src/pages/projects.astro) |
| Browser tab title and site description | [`src/config.ts`](./src/config.ts) |
| Home, Projects, and About navigation links | [`src/components/SideBarMenu.astro`](./src/components/SideBarMenu.astro) |
| Mobile header name | [`src/components/Header.astro`](./src/components/Header.astro) |
| Sidebar initials and profile text | [`src/components/SideBar.astro`](./src/components/SideBar.astro) |
| Copyright name and Astrofy credit | [`src/components/Footer.astro`](./src/components/Footer.astro) |
| Sidebar's school/subject text or future social links | [`src/components/SideBarFooter.astro`](./src/components/SideBarFooter.astro) |
| Site colors | [`tailwind.config.cjs`](./tailwind.config.cjs) |
| Background and decorative styling | [`src/styles/global.css`](./src/styles/global.css) |
| Browser tab icon | [`public/favicon.svg`](./public/favicon.svg) |

To add an image, put the file in [`public/`](./public/) and refer to it from a page with a path like `/portrait.jpg`. Avoid editing `node_modules/` or `dist/`; those are installed packages and generated build output, not the source of the site.

To add a new page, create an `.astro` file inside [`src/pages/`](./src/pages/). For example, `src/pages/contact.astro` becomes the `/contact` page. Add a link to it in `SideBarMenu.astro` if you want it in the navigation.

## Publish the site

The workflow in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) builds and deploys the site when changes are pushed to the `main` branch. In the GitHub repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

To publish an edit, use VS Code's **Source Control** view to review your changes, commit them, and push to `main`. GitHub Actions will build and publish the site; check the **Actions** tab if a deployment fails.

## Template credit

This site is based on [Astrofy](https://github.com/manuelernestog/astrofy), an MIT-licensed portfolio template. See [`LICENSE`](./LICENSE).
