# Baguette Run site

The coming soon page for Baguette Run. It's plain HTML, CSS and a little JavaScript, with no build step.

Live: https://baguetterun.com

## Edit it

- `index.html`: the words and the page details used for link previews
- `style.css`: layout and colours
- `skier.js`: plays the skier's carving loop from `assets/carve-1.webp` and `carve-2.webp`
- `snow.js`: falling snow and the powder behind the skier
- `assets/`: pictures rendered from the game (mountains, logo, skier, icons and the link preview card)

When you change the CSS, a script or the skier pictures, raise every `?v=` number in `index.html`. Browsers keep files for 10 minutes, and without it they can mix the old and new versions.

To see it locally, run this and open http://localhost:8080:

```sh
python -m http.server 8080
```

GitHub Pages publishes the `main` branch, so a push to `main` goes live within a few minutes.

## The domain

`CNAME` holds the custom domain, so don't delete it. The DNS for baguetterun.com is in Cloudflare: A records for `@` pointing at GitHub Pages, and `www` as a CNAME to `haywirephoenix.github.io`. Keep them on **DNS only**, so GitHub can renew the HTTPS certificate.

## Credits and rights

The font is Barlow Condensed, under the [SIL Open Font License](fonts/OFL.txt).
Everything else is © 2026 Absolute Scenes Studios, all rights reserved. This repository is public to host the page. It isn't open source.
