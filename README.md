# Aisthēsis — Ways of Seeing the Unseen

Exhibition website for AISTHESIS (Ilmin Museum of Art, Seoul · Dec 18–28, 2026).
Layout after the Seoul Design Festival site (fixed left sidebar, bracket-framed hero with a curved right edge, heavy rules, square controls). Graphics and colours come only from the Aisthesis identity.

Fonts (Adobe Fonts kit `cvc0dmi`): neue-haas-grotesk-display / -text for UI and body, freight-display-pro for the Aisthēsis wordmark and quotes. Pretendard is loaded as the Korean fallback.

Open `index.html` in a browser. No build step.

```
index.html
css/style.css
js/main.js            works data + slider, carousel, filters, accordion, header colour
assets/logo-aisthesis.svg
assets/star.svg
assets/img/           ← add images here (see below)
```

## Images to add

Hero slides whose image is missing are skipped automatically; other missing images fall back to the lilac → grey Aisthesis gradient.

| File | Source |
| --- | --- |
| `assets/img/mockup.jpg` | included — façade banner mockup (hero slide 1) |
| `assets/img/poster.png` | Figma › “Aisthesisposter 1” — export PNG @2x |
| `assets/img/pamphlet.png` | Figma › “Aisthesis1 4” — export PNG @2x |
| `assets/img/guide-map.png` | Figma › “Aisthesisinside 1” — export PNG @2x |
| `assets/img/works/01.jpg` … `10.jpg` | NASA images, numbered as in the exhibition (01 Almería … 10 Lake Fitri) |

## Sidebar colour
The sidebar switches between the identity colours (pink, lilac, grey) per section — set with `data-tone` on each section; colours are the variables at the top of `css/style.css`.
