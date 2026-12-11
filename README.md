<p align="center"><img src="src/assets/luch-mark.svg" width="128" alt="Luch"></p>

<h1 align="center">Luch documentation</h1>

<p align="center">Project anything, anywhere.<br>Install, use and integrate Luch: <a href="https://luch-stream.github.io/">luch-stream.github.io</a></p>

<p align="center">
<a href="https://github.com/Luch-stream/luch-android"><img src="https://img.shields.io/badge/Android-555?style=flat-square&logo=android&logoColor=white" alt="Android"></a>
<a href="https://github.com/Luch-stream/luch-win"><img src="https://img.shields.io/badge/Windows-555?style=flat-square&logo=windows&logoColor=white" alt="Windows"></a>
<a href="https://github.com/Luch-stream/luch-mac"><img src="https://img.shields.io/badge/macOS-555?style=flat-square&logo=apple&logoColor=white" alt="macOS"></a>
<a href="https://github.com/Luch-stream/luch-linux"><img src="https://img.shields.io/badge/Linux-555?style=flat-square&logo=linux&logoColor=white" alt="Linux"></a>
<a href="https://github.com/Luch-stream/luch-deck"><img src="https://img.shields.io/badge/Steam%20Deck-555?style=flat-square&logo=steamdeck&logoColor=white" alt="Steam Deck"></a>
<a href="https://github.com/Luch-stream/luch-obs"><img src="https://img.shields.io/badge/OBS-555?style=flat-square&logo=obsstudio&logoColor=white" alt="OBS"></a>
<a href="https://github.com/Luch-stream/luch-linux/tree/main/browser-extension"><img src="https://img.shields.io/badge/Browser%20extension-555?style=flat-square&logo=googlechrome&logoColor=white" alt="Browser extension"></a>
<b><img src="https://img.shields.io/badge/Docs-FFB547?style=flat-square&logo=readthedocs&logoColor=black" alt="Docs"></b>
</p>

The site is [Astro Starlight](https://starlight.astro.build/) in English, Russian and Ukrainian, with search, `llms.txt`
(`/llms.txt`, `/llms-full.txt`, `/llms-small.txt`) and every page as Markdown at `<page>/index.md`.

## Edit

- Pages: `src/content/docs/` (English), `src/content/docs/ru/` (Russian) and `src/content/docs/uk/` (Ukrainian), the same
  paths in each.
- The landing page's blocks: `src/components/`; colours and layout: `src/styles/luch.css`.
- Icons: copies of luch-linux `assets/transports/` (`src/assets/icons/`); screenshots from the apps' repositories
  and luch-site (`src/assets/shots/`).
- The sources of truth are the repositories and their `docs/`. A page here summarises; it never adds a feature the
  code doesn't have.

```sh
npm ci
npm run dev       # http://localhost:4321
npm run build     # fails on a broken internal link
```

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).

## Contributing

<a href="https://github.com/Luch-stream/Luch-stream.github.io/graphs/contributors"><img src="https://contrib.rocks/image?repo=Luch-stream/Luch-stream.github.io" alt="Contributors"></a>

Found something wrong or missing? [Open an issue](https://github.com/Luch-stream/Luch-stream.github.io/issues).

## License

[GPL-3.0-or-later](LICENSE).
