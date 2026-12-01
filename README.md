# Binghong Li Academic Website

A static academic website at https://joeli558.github.io/, published by GitHub Pages from `main`.

The site uses a white background, serif typography, a small portrait, plain navigation links, and citation lists. Research, publications, working papers, education, and writing appear on a single page. There are no animations, galleries, gradients, theme controls, or external frontend dependencies.

## Files

- `index.html`: homepage with readable static content
- `styles.css`: shared responsive and print styles for all pages
- `script.js`: renders published content or the current browser's editing preview
- `content/site-content.js`: profile and research content
- `paper.html` and `paper.js`: individual paper citations and reading links
- `admin.html` and `admin.js`: existing browser-based content editor
- `assets/`: portrait, paper PDFs, and retained photographs

## Editing

Use the editor at `admin.html` to update the profile, papers, education, and writing. Save Preview applies changes in the current browser. Export `site-content.js`, replace `content/site-content.js`, and publish through `main` to update the public website. Keep the static content in `index.html` consistent with the published data so that the page remains readable without JavaScript.

The publication list includes published and accepted articles; forthcoming entries retain their status in the citation. Working papers appear in a separate list. Paper titles link to a publisher page, DOI, or available PDF.
