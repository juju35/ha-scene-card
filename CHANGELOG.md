# Changelog

## 1.4.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.3.2 - 2026-12-27

### Fixes
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.3.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.
- The keyboard focus stays on its button when the card is drawn again.

## 1.3.0 - 2026-12-22

### Features
- The room of the illustrated header takes the mood of the active scene, read from its name in the card's languages: a film night (screen, speakers, seats and a pink light strip), a morning (wide window, sun coming in, a hot cup), or the lit living room for any other scene. At rest the living room is grey with its lamps off, as before.
- The living room is redrawn around the card's sofa and lamps: a larger window on hills and clouds, a plant, a picture.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.2.9 - 2026-12-10

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards and gives them their state before attaching them (one by one in the masonry view, and a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded, whatever its `language` option. Every card and visual editor configured so far is now redrawn, attached or not; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load (a cold start, a network hiccup) is fetched again a few times, with a growing delay, instead of leaving English for good.
- **Buttons per the ha-* charter**: no filled button any more — an outline on a see-through face (the Run / Stop buttons, the popup's buttons, the mini card's scene buttons, the presets), the main or active one with an accent outline and accent icon; the area filter reads as tabs (grey text, the picked area underlined).

## 1.2.8 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.

## 1.2.7 - 2026-12-03

### Fixes
- **Child devices** (Home Assistant 2026.12 splits multi-outlet and multi-channel devices of Matter, ZHA, HomeKit and UniFi into child devices): an entity whose child device has no area of its own takes the area of its parent device in the area grouping, so it no longer drops out of its room.

## 1.2.6 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.

## 1.2.5 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/` (entry `src/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.2.4 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.2.3 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.2.2 - 2026-11-20

### Fixes
- An unavailable scene reads "Unavailable" and its tile (and its mini-card button) is disabled, instead of offering an activation that could only fail and saying "Never".
- Visual editor: `scenes` / `scripts` written in YAML as objects (`entity`, `name`, `icon`, `color`) are no longer shown in an entity picker that would drop them on the next change; the field is hidden (YAML only) and comes back for plain entity lists.
- Mini card: the scene buttons follow the area picked in the expanded view, like the active-scene lines above them.

### Performance
- The active scene is found in one pass over the scenes (the last activation per light) instead of comparing every pair of scenes, on every light change.
- The entity ids are listed once per state update and shared by every card and call, instead of a full scan of the states each time.

### Maintenance
- CI: npm downloads cached (validate, release, screenshots); the screenshots job no longer installs the unused `gh` package.

## 1.2.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.2.0 - 2026-11-17

### Features
- Illustrated header on the full and the mini card (90 px): a living room on the right — window on the sky, floor lamp and the card's sofa-and-lamp drawing on a 10 px parquet strip edge to edge — lit with a breathing lamp while a scene is active, greyed with its lamps off otherwise; day and night pictures (stars and moon in the window). The header icon's color follows the status: accent with a scene active or a script running, grey at rest, red when every scene and script is unavailable.
- New options `illustration` (`false` keeps the classic header) and `illustration_theme` (`auto`: night when `sun.sun` is below the horizon or with the dark theme, even while the sun is up; `day`, `night`), in both visual editors.
- A status pill right after the title on every header, in the header icon's colour: the scripts running, else *Active* (the subtitle then names the scenes without repeating it), *Unavailable* or *Idle*; it stays beside the title only while the whole title and the pill's whole label fit on that row (measured in the real fonts, so in every language), otherwise it takes its own line under a one-line subtitle, keeping only its dot when even that would not fit above the floor strip and on a card of 200 px or less (banner and classic header). The mini card's detail button is the small frosted round button in the banner's top right corner.

### Fixes
- The header pill, the subtitle and the hero no longer say the same thing: with the hero shown, the subtitle stays empty (the hero names the active scene), and "active" beside the scene's name only while the pill says something else (a script running). Without the hero, the subtitle still names the active scene.

## 1.1.0 - 2026-11-16

### Features
- New look, common to the other cards: a hero with an illustration (the active scene, its area and when it was activated, its lights on, the running scripts), scenes as tiles tinted in their color when active, scripts as rows with a ring while they run and Run / Stop buttons.
- The mini card shows the illustration next to its lines.
- New option `show_hero`.

### Fixes
- SmartThings scenes: their numeric icon codes are no longer shown as icons, and their own color tints the tile.
- Philips Hue scenes on a room or zone without an area: the active scene is found from the lights of the room's device, or of the area named as the group; deCONZ and other scenes without members use the lights of their area.
- Lutron Caséta, Velux and Hunter Douglas PowerView listed among the supported integrations.
- The hero follows the area filter and `show_scripts: false`; a long scene name ends with an ellipsis; the hero uses the scene's own icon.
- The count of lights on only counts the lights a scene sets (a light group by its members), never those of its area.
- The mini card keeps its scene buttons on narrow cards, on a row of their own.
- A running script is shown in the card's accent everywhere; very light SmartThings colors are darkened so their icon stays readable; "No active scene" no longer shown twice.

## 1.0.0 - 2026-11-16

First release.

### Features
- **Scene Card** (`custom:scene-card`): scenes in a grid of tiles launched with a tap, the active scene highlighted, when each was last activated; scripts with their running state, last run and a run or stop button; a filter by area.
- **Scene Mini Card** (`custom:scene-mini-card`): compact view with the active scene, the running scripts and the first scenes as buttons; the detail button switches to the full card.
- Every scene integration (Home Assistant, Philips Hue with its smart scenes, deCONZ, LIFX, SmartThings, Tuya, Overkiz, KNX…); icons from Home Assistant, the card or the scene's name.
- Animations of a scene launched (ripple) and a script running (turning arc).
- Visual editor for both cards; light and dark themes; 22 languages, English in the bundle and every other language in its own file loaded on demand.
