# Changelog

**Scope:** What each version of `@noldova/brand` holds, newest first.

Each version's section is written by the pull request that changes the version, from the pull requests merged since the previous version; other pull requests don't edit this file.

## 0.0.5

- An app whose icon blurs when it's tiny can bring a simpler version, `AppIcons.smallFileOf(app)`, and every image whose tile is under 32 px wide is drawn from it; `RasterImage.path` names the source such an image is drawn from (#27).
- Browser's icon is a bigger, filled planet with the whole ring where its tile is under 32 px wide, also shipped as `icons/browser-small.svg` (#27).

## 0.0.4

- Browser's icon is a planet with a ring, in violet `#7048e8`, the colour of the new group `AppGroup.Web`, for apps that go to the web (#23).
- A macOS tray template shrinks a glyph wider than its image to fit it (#23).

## 0.0.3

- Each app's glyph ships alone, without its tile, at `icons/<app>-glyph-on-light.svg`, inked `#3b3b3b`, and `icons/<app>-glyph-on-dark.svg`, inked `#ffffff`, for a site's header or another place that shows the glyph on the page's own background (#17):
  - each is the tile icon's own shapes, built from its source with the tile taken away, in the wordmarks' ink for that background;
  - its view box ends at the edges of its strokes, measured from the shapes' exact geometry, so it lines up with text beside it.
- `AppIcons.glyphFileOf` names an app's glyph file for a background; `GlyphBuilder` builds the glyph's SVG and `GlyphBounds` measures its view box, refusing, so the build fails, any shape, path command, transform, stroke or attribute text it can't measure exactly (#17).

## 0.0.2

- Each app's tray icon ships in four states, idle, unread, running and both, at `icons/tray/<app>/`, built from the app's icon source (#13):
  - for Windows and Linux, `tray-<state>.ico` at 16, 20, 24, 32, 40 and 48 px, and `tray-<state>.png` and `@2x.png` at 32 and 64 px: the whole icon on its tile, with a white dot inside the tile's top right corner for unread and a white ring inside its bottom right corner for running;
  - for macOS, `tray-<state>Template.png` and `Template@2x.png` at 16 and 32 px: the icon's glyph alone in black, its strokes a quarter wider, with a black dot and ring, for macOS to tint;
  - the glyph is cut away around each mark.
- `TrayBuilder`, `TrayState` and `TrayStyle` build a tray icon's SVG; `RasterFile.check` refuses a rendered image of another size or, for a template, a visible pixel that isn't black (#13).

## 0.0.1

The first version: the group colours, each app's icon, the logos, and Noldova Sans Rounded Bold.

- The group colours, written once, and each app's icon, TeamRun's, Commitline's, Desktop's, Terminal's, Commander's and Browser's, and Noldova's own, each built from one SVG source in `icons/` (#3; Commander's, #7).
- Each icon ships as its SVG and as PNG, `.ico`, `.icns` and dock images at each size, which headless Chromium renders from that SVG (#7).
- The Noldova, TeamRun, Commitline and Commander wordmarks, set in Noldova Sans Rounded, our own typeface under the SIL Open Font License, each shipped as an SVG for a dark and for a light background (#3, #6).
- Noldova Sans Rounded Bold ships as `fonts/noldova-sans-rounded-bold.otf` and `.woff2`, with kerning and its licence, `fonts/OFL.txt` (#9).
