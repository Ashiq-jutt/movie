# Movie — Cinema Ticket Booking (React Native CLI)

A pixel-faithful React Native CLI implementation of the four screens in
[`design/`](design/): **Choose Movie**, **Movie Detail**, **Choose Seats** and
**Mobile Ticket**. Frontend only — all state is in-memory, no backend.

<p align="center">
  <img src="design/1.png" width="100%" alt="Design reference" />
</p>

## Running it

```bash
npm install

# iOS
bundle install                      # once
cd ios && bundle exec pod install && cd ..
npm run ios

# Android
npm run android
```

## How the design was matched

The artboards in `design/` are **603 × 1304 px**, which is a 393 × 852 dp
iPhone viewport at 1.534×. Rather than eyeballing values, every colour, radius
and offset was read out of the PNGs with a pixel sampler and converted through
one helper:

```ts
// src/theme/metrics.ts
d(31)   // 31 design px -> dp, scaled to the current device width
f(34)   // 34 design px -> font size, scaled more gently
```

So `d(155)` is the poster tile width, `d(87)` the tab bar height, and the whole
layout stays proportional on other handsets instead of drifting.

Notable measurements that came out of that pass:

| Element | Measured |
| --- | --- |
| Cinema screen arc | `M40,285 Q300,175 562,285` — an exact quadratic fit |
| Seat glyph | 47 × 35 px; 25 px backrest, 9 px armrests |
| Seat grid | 9 columns on a 61.6 px pitch, rows 1 and 3 offset by half a step |
| Date/time arc | 5 columns, centre column 32 px wider, flanks stepping down 31 px |
| Ticket notch | Semicircle, r = 36 px, centred on the tear line |
| Typeface | Poppins (single-storey `a`/`g`, circular `o`) |

The seat states in the mockup were classified pixel-by-pixel and encoded in
`src/data/seats.ts`, so the grid opens showing exactly the pattern in the
design — including the pre-selected pair, which under the hall's global seat
numbering really are **row 2, seats 9 and 10**, matching the ticket.

## Architecture

```
src/
  theme/        colours, Poppins type scale, design-px -> dp conversion
  components/   Gradient, NeonBorder, Seat, ScreenArc, TicketCard, TabBar, …
  icons/        every glyph as an inline SVG path
  screens/      the four designed screens + Cinemas / Categories / Profile
  navigation/   native stack over a bottom tab navigator
  context/      BookingContext — movie, date, time, seats, purchased tickets
  data/         movies, showtimes, seat map
```

### Native dependency choices

- **`react-native-svg`** does all the heavy lifting: gradients, the neon edge
  strokes, seat glyphs, the screen arc, barcodes and the notched ticket
  silhouette (a real `ClipPath`, not a faked overlay).
- **`react-native-linear-gradient` was deliberately left out.** It still ships
  without a codegen spec, so on RN 0.87's New Architecture it only works
  through the legacy interop shim. `src/components/Gradient.tsx` provides the
  same API on top of `react-native-svg`, which is Fabric-native.
- Fonts are real Poppins TTFs in `src/assets/fonts`, linked into both native
  projects via `react-native.config.js`.

## What is wired up

- Search filters every movie by title, subtitle and genre.
- Tapping any poster opens that film's detail screen with its own artwork and
  synopsis; **read more** expands the inline synopsis.
- Date and time chips are selectable; **Reservation** asks for a showtime
  before it will continue.
- Seats toggle, respect the reserved map, and drive the live section, seat
  list and total in the bottom sheet.
- **Buy** writes a ticket into the booking context and jumps to the Tickets
  tab, where the card shows the real date, time, row, seats and a barcode
  derived from the booking.
- The tab bar's raised puck follows the active tab, as in the mockups.

## Artwork

Posters stream from the TMDB image CDN. If a request fails, `MoviePoster`
falls back to the brand gradient with the title set in it, so a tile never
renders broken. Every poster URL was fetched and visually checked against its
title, so nothing is mislabelled.

## Notes

- Gradients go through `src/components/Gradient.tsx`, which splits `rgba()`
  into `stopColor` + `stopOpacity`. react-native-svg ignores the alpha channel
  of an `rgba()` string in `stopColor`, which silently turns a
  fade-to-transparent into a flat fill.
- `<Defs>` ids come from React's `useId()` rather than a module counter, so a
  Fast Refresh module reset cannot make two gradients share a `url(#…)`.
- `PressableScale` animates the `Pressable` itself, so callers can pass
  `position: absolute`, margins and flex and have them behave normally.
- Metro's `ReactNativeFeatureFlags` resolution warning comes from
  `@react-native/virtualized-lists` reaching into a private React Native path.
  It is an upstream RN 0.87 packaging issue, not project code.

## Verified

**iOS** — built and run on an iPhone 17 Pro simulator (iOS 26.4, New
Architecture / Fabric). All four screens were captured and diffed against the
mockups with a pixel sampler; backgrounds, panel gradients and type sizes were
tuned until they matched.

`npx tsc --noEmit`, `npx eslint .` and `npx jest` all pass, and the JS bundles
build for both platforms.

**Android** — not yet run. Autolinking resolves all three native modules for
Android, the Poppins TTFs are in `android/app/src/main/assets/fonts/`, and
`react-native bundle --platform android` succeeds, but the Gradle build could
not be completed on the machine it was developed on: the JVM was repeatedly
killed while downloading `react-android` / `hermes-android` because swap was
saturated (~19.8 GB of 20.5 GB used). Nothing in the failure pointed at
project configuration. Close some applications and run `npm run android` to
confirm.
