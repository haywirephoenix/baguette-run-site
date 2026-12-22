# Baguette Run site

The coming soon page for Baguette Run. It's plain HTML, CSS and a little JavaScript, with no build step.

Live: https://haywirephoenix.github.io/baguette-run-site/

## Edit it

- `index.html`: the words and the page details used for link previews
- `style.css`: layout and colours
- `snow.js`: falling snow and the powder behind the skier
- `assets/`: pictures rendered from the game (mountains, logo, skier, icons and the link preview card)

To see it locally, run this and open http://localhost:8080:

```sh
python -m http.server 8080
```

GitHub Pages publishes the `main` branch, so a push to `main` goes live within a few minutes.

## Moving to its own domain

1. Set the custom domain under **Settings → Pages** and add the DNS records it asks for.
2. Change the `og:url` and `og:image` addresses in `index.html`.

## Credits and rights

The font is Barlow Condensed, under the [SIL Open Font License](fonts/OFL.txt).
Everything else is © 2026 Absolute Scenes Studios, all rights reserved. This repository is public to host the page. It isn't open source.
