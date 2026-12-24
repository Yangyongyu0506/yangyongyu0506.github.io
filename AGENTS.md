# Repository Guidelines

## Project Structure

GitHub Pages serves this static portfolio from the root of `main`. Edit `index.html` for the homepage and inline SVG diagrams, and `404.html` for the error page. Keep styles in `assets/css/style.css`. Under `assets/js/`, `main.js` handles page interactions and `i18n.js` handles language switching.

Store images, self-hosted fonts, video clips, and the résumé PDF in `assets/img/`, `assets/fonts/`, `assets/videos/`, and `assets/files/`, respectively. Video posters live in `assets/img/video/`. Use the screenshots in `docs/` as visual references.

## Local Development and Generated Assets

Run commands from the repository root. Previewing the site requires no build step.

- `python3 -m http.server 8000` serves the site at http://localhost:8000. Visit `/404.html` directly to preview the error page.
- `python3 tools/build-i18n.py` checks translation keys and generates `assets/js/i18n-data.js`. Commit the generated file alongside translation changes.
- `python3 tools/subset-fonts.py` rebuilds font subsets when copy introduces new characters. Run it after generating translations. Install fontTools, Brotli, and Noto CJK first, and check the font paths in the script.

## Coding Style and Translations

Use two spaces for HTML, CSS, and JavaScript and four for Python. Follow existing naming patterns such as `.plot-svg` for CSS classes and `meta.title` for translation keys. Keep browser scripts dependency-free. No formatter or linter is configured.

Edit Chinese copy in the HTML and mirror it in `i18n/source.json`. Update matching keys in `i18n/en.json` and `i18n/de.json` following [the translation guide](i18n/STYLE.md).

## Testing Guidelines

The repository has no automated test suite or coverage threshold. Before submitting changes, manually check both pages in Chinese, English, and German. Verify that language selection survives a reload and updates the page title and HTML `lang` attribute. Check desktop and mobile layouts in both themes, test keyboard navigation, and look for clipped text or missing glyphs.

## Commits and Pull Requests

Use a short, imperative English subject like `Add English and German versions with client-side language switch`. Describe the change, link any related issue, and list the checks you ran. Include desktop and mobile screenshots for visible changes.
