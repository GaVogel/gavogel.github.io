# Gabriel Vogel · Academic website

A static academic profile for NeurIPS 2026 and research opportunities starting in spring 2027. The site uses HTML, CSS, and a small theme script. GitHub Pages serves the files directly.

## Local review

For a preview containing only the public files, run these commands from this folder, then open `http://127.0.0.1:8000/`.

```sh
preview_dir=$(mktemp -d)
cp -R index.html compact.html styles.css compact.css theme.js assets "$preview_dir/"
python3 -m http.server 8000 --bind 127.0.0.1 --directory "$preview_dir"
```

Press Ctrl+C to stop the server. Review the links and downloads, test the theme button, and expand **Share by QR code** in the footer.

Open `http://127.0.0.1:8000/compact.html` to review the compact networking page. Its **Research & publications** link leads to the full academic profile. Update the profile details on both pages when your affiliation or availability changes.

## Deploy on GitHub Pages after review

1. Use a public repository named `gavogel.github.io` under the GitHub account `GaVogel`. This is the repository name GitHub Pages requires for the account’s root website. See [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart).
2. Commit `index.html`, `compact.html`, `styles.css`, `compact.css`, `theme.js`, `assets/`, `.nojekyll`, `.gitignore`, and this README to `main`. Keep the original `Gabriel_Vogel_CV.pdf` local. Check that the only CV on the branch is `assets/Gabriel_Vogel_CV_Public.pdf`.
3. In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. See the [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. Open `https://gavogel.github.io/` for the full profile and `https://gavogel.github.io/compact.html` for the compact version. Check links and downloads there, and scan the QR code with a phone before printing or sharing it. Both QR files encode the compact page at `https://gavogel.github.io/compact.html`.

## Edit the site

- **Research, availability, and profiles.** Edit the content in `index.html`. Update the page title, description, and social metadata at the top as needed.
- **Headshot.** Replace `assets/Gabriel_Vogel_photo.jpg` and update the `img.portrait` dimensions in `index.html`. Adjust `object-position` in `styles.css` if needed to keep your face centered.
- **Theme.** Edit the color variables at the top of `styles.css`. The site follows the visitor’s system preference until they use the theme button. `theme.js` saves their choice when browser storage is available.
- **CV and contact.** Replace only `assets/Gabriel_Vogel_CV_Public.pdf` with a public copy. Check both selectable text and embedded links for private addresses. Edit `assets/Gabriel_Vogel.vcf` alongside the site if your professional contact details change.
- **QR code.** Generate a static SVG and PNG from the exact published HTTPS URL with a four-module white border and dark modules. Save them as `assets/website-qr.svg` and `assets/website-qr.png`, then scan both. With a locally installed `qrencode`, for example:

  ```sh
  site_url='https://gavogel.github.io/compact.html'
  qrencode -l M -m 4 -t SVG -o assets/website-qr.svg "$site_url"
  qrencode -l M -m 4 -s 14 -t PNG -o assets/website-qr.png "$site_url"
  ```
