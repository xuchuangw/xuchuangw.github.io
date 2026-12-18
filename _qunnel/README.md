# Qunnel

[qunnel.org](https://qunnel.org/) runs on the Cloudflare Worker named `qunnel`. Both the apex domain and [www.qunnel.org](https://www.qunnel.org/) serve the same deployment. Personal links use the www hostname. Canonical URLs and the sitemap use the apex domain. The static files are in `public/`. The leading underscore on `_qunnel` keeps this site out of the personal Jekyll build.

- `public/index.html` contains the group overview and research directions.
- `public/team/index.html` contains the group leader and mentoring roster.
- `public/openings/index.html` contains positions, funding information and application emails.
- `public/assets/site.css` controls the shared design. Navigation and footer links live in each HTML file.

## Preview and deploy

From the homepage repository root, run `python3 -m http.server 4100 --bind 127.0.0.1 --directory _qunnel/public`. Visit [the local site](http://127.0.0.1:4100/) and check the team, openings, application email links and return link to the personal homepage.

The lab has a separate deployment. A GitHub Pages build updates the personal site only. To package Qunnel, run the following from the repository root, using a fresh ZIP archive each time.

```sh
cd _qunnel/public
zip -X -r "/tmp/qunnel-$(date +%Y%m%d-%H%M%S).zip" assets index.html team openings 404.html robots.txt sitemap.xml -x '*/.DS_Store' '*/._*'
```

Open Cloudflare’s Workers & Pages dashboard, select **qunnel**, choose **New deployment** and upload the ZIP. Confirm that `index.html` is at the archive root, HTML handling is `auto-trailing-slash` and missing pages use `404-page`. Check the new deployment on [the group site](https://qunnel.org/), [team](https://qunnel.org/team/) and [openings](https://qunnel.org/openings/).

The personal site keeps its original `CNAME` for `xuchuangw.com`. Its `_pages/team.md` and `_pages/openings.md` retain the old links as redirects. The legacy homepage fragment `#joining-the-lab` points to the group link.
