# Run Cake Run - LLM Context Guide

## What is this?
A PWA (Progressive Web App) bringing to life Eva's hand-drawn app design from Nov 25, 2019.
She was 14 when she designed "Run Cake Run" - a sharing economy meets social media blogging platform for home bakers.

## Project structure
```
bakekake/
  BUILD.bazel         # Bazel build targets (:serve, :install)
  MODULE.bazel        # Bzlmod config
  .bazelversion       # Pinned Bazel version for bazelisk
  index.html          # SPA shell, loads all JS/CSS
  manifest.json       # PWA manifest for installability
  sw.js               # Service worker for offline support
  css/style.css       # All styling, themed to Eva's drawings
  js/
    data.js           # Mock users (Eva, Marielle, Øyvind), cakes, messages
    storage.js        # localStorage wrapper
    screens.js        # HTML templates for each screen
    app.js            # Router, navigation, event handlers
  images/
    page-01..15.png   # Eva's original PDF pages as PNGs (used as screen backgrounds)
```

## Screens (mapped to Eva's wireframes)
1. Landing (page-01 title, page-03 wireframe) → Login/Register/Options
2. Login (page-04) → Tap name to log in (Eva/Marielle/Øyvind)
3. Register (page-05) → Social buttons (mock only)
4. Profile (page-07) → Tabs: Profil|Friends|Map|Buy extra + Bake/Cake buttons
5. Bake a Cake (page-08) → Search cakes, baking tips
6. Cake requests (page-09) → Browse/post cake needs
7. Messaging (page-10) → Chat between family members
8. Friends (page-11) → Add/view friends split view
9. Map (page-12) → Globe with family member pins
10. Buy Extra shop (page-13) → Baking supplies + advertise
11. Options (page-14) → Sound/Music toggles

## Key conventions
- No framework dependencies - vanilla HTML/CSS/JS only
- No real auth - just tap a name to "log in"
- All data is mock/localStorage - no backend
- Eva's original hand-drawn wireframe images used as decorative backgrounds
- 3 hardcoded users: Eva, Marielle, Øyvind (family)
- Bazel build: `bazelisk run //:serve` to dev, `bazelisk build //:install` to package

## Design palette (from Eva's drawings)
- Landing: dark teal background, golden/orange path
- Login: pink polka dots
- Register: blue rain lines
- Profile: bright yellow
- Bake: confetti/sprinkles on white
- Cake: orange triangles/chips
- Friends: purple/magenta
- Shop: red shopping bags on white
- Options: white with cupcake
