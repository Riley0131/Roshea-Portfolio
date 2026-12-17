# Roshea-Portfolio

Personal portfolio site. Static HTML/CSS/JS, deployed via GitHub Pages.

## Changing colors

**All colors live in [`theme.css`](theme.css).** Nothing else in the project
hardcodes a color — `styles.css`, both pages, the navbar, and the network
topology diagram all read CSS variables from that one file.

It holds two palette blocks:

| Block | Selector | Current look |
| --- | --- | --- |
| Dark | `:root, :root[data-theme="dark"]` | Navy + teal/blue |
| Light | `:root[data-theme="light"]` | Cream + black/dark green |

Edit a value in a block, reload, done. The biggest levers are at the top of
each block:

- `--primary` / `--primary-2` / `--accent` — brand colors. If you change one,
  update its `-rgb` twin on the following line too (space-separated channels,
  e.g. `#5eead4` → `94 234 212`); glows and translucent fills are built from it.
- `--bg` — page background.
- `--text` / `--muted` / `--faint` — the three text levels.
- `--tint-rgb` — the color layered at low opacity to make every card, pill,
  border and hover state. Changing this one value re-tones all the surfaces.

The `DERIVED` section at the bottom composes those into panels, shadows,
buttons and callouts. You don't normally need to touch it.

## How the theme is chosen

[`shared/theme.js`](shared/theme.js) sets `data-theme` on `<html>` before the
page paints:

1. If the visitor has used the toggle before, their saved choice wins
   (`localStorage`).
2. Otherwise it follows their OS light/dark setting, and keeps following it
   until they pick one.

The floating sun/moon button in the bottom-right corner does the switching;
`theme.js` injects it, so there's no markup to add per page.

With JavaScript off, the site stays dark and fully functional.

## Adding a new page

Copy the two lines from `index.html`'s `<head>` (adjust the relative paths):

```html
<link rel="stylesheet" href="styles.css" />
<script src="shared/theme.js"></script>
```

`styles.css` pulls in `theme.css` itself, and `theme.js` must stay in `<head>`
and un-deferred so the theme applies before the first paint.

## Layout

```
index.html                     Main portfolio page
styles.css                     Site styles (imports theme.css)
theme.css                      >> All colors, both palettes <<
shared/theme.js                Theme resolution + floating toggle
shared/navbar.js               Shared navbar markup + behavior
homeServer/homeServer.html     Home lab project page (topology SVG is inlined
                               here so its colors follow the theme)
```
