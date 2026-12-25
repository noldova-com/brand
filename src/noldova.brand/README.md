# @noldova/brand

Noldova's app icons, the colours of the app groups, and the Noldova, TeamRun, Commitline and Commander logos.

## Install

```bash
npm install --save-exact @noldova/brand
```

Pin it exactly, so every build of an app shows the same icon.

## Use

### Colours

Each group of apps has one colour, and every app in a group takes it as its tile's colour:

```ts
import { App, AppGroup, AppIcons, GroupColours } from "@noldova/brand";

const agents = GroupColours.of(AppGroup.Agents); // "#3b5bdb"
const terminal = AppIcons.colourOf(App.Terminal); // "#0c8a76", the developer tools' colour
const group = AppIcons.groupOf(App.Desktop); // AppGroup.Platform
```

| Group | Colour |
|---|---|
| `AppGroup.Agents` | `#3b5bdb` |
| `AppGroup.DeveloperTools` | `#0c8a76` |
| `AppGroup.Office` | `#e8590c` |
| `AppGroup.Communication` | `#2f9e44` |
| `AppGroup.Creative` | `#c2255c` |
| `AppGroup.Business` | `#9c36b5` |
| `AppGroup.Platform` | `#495057` |
| `AppGroup.Web` | `#7048e8` |

### Icons

The package holds each app's icon, a white glyph on a rounded tile in its group's colour, as an SVG at `@noldova/brand/icons/<app>.svg`:

| App | Group | Icon |
|---|---|---|
| `App.TeamRun` | Agents | `icons/teamrun.svg` |
| `App.Commitline` | Developer tools | `icons/commitline.svg` |
| `App.Terminal` | Developer tools | `icons/terminal.svg` |
| `App.Commander` | Developer tools | `icons/commander.svg` |
| `App.Desktop` | Platform | `icons/desktop.svg` |
| `App.Browser` | Web | `icons/browser.svg` |

Noldova's own icon, `NoldovaIcon.file`, is `icons/noldova.svg`: the "N" of its wordmark in `#3b3b3b` on a white tile with a 1 px `#e0e0e0` edge, in no group.
Its 1 px edge is drawn for the size the icon is shown at, so the package also ships `icons/noldova-16.svg`, `-32`, `-64` and `-256`, `NoldovaIcon.fileAt(size)`: use the file for the size you show, and `icons/noldova.svg` at 512 px.

`AppIcons.fileOf` gives an icon's path in the package, which Node.js and a bundler resolve through the package's exports:

```ts
import { App, AppIcons } from "@noldova/brand";

const url = import.meta.resolve(`@noldova/brand/${AppIcons.fileOf(App.TeamRun)}`);
```

An Angular app copies the icons into its build as assets in `angular.json`, and shows one by its path:

```json
{ "glob": "*.svg", "input": "node_modules/@noldova/brand/icons", "output": "icons" }
```

```html
<img src="icons/teamrun.svg" alt="TeamRun" width="32" height="32">
```

Beside each SVG, the package ships the same icon in the formats a platform or a site needs, each size rendered from the SVG directly:

| File | Sizes | For |
|---|---|---|
| `icons/<app>-<size>.png` | 16, 32, 48, 64, 128, 180, 256, 512 and 1024 px | Linux, an app's window and About box, and a site's PNG favicon (32) and touch icon (180) |
| `icons/<app>.ico` | 16, 24, 32, 48, 64, 128 and 256 px in one file | Windows |
| `icons/<app>-favicon.ico` | 16, 32 and 48 px in one file | A site's `favicon.ico` |
| `icons/<app>-dock-<size>.png` | 512 and 1024 px | The macOS dock, on Apple's icon grid: the tile 824 of 1024 px wide, with a margin and the shadow the grid draws |
| `icons/<app>.icns` | 16 to 1024 px of the dock image | A macOS app bundle |

`<app>` is the `App` value, or `noldova` for Noldova's own icon, whose sizes are rendered from the SVG built for each, so its edge stays one pixel wide.
Keep the tile's corners transparent, as the files have them; never put a PNG on a square of colour of its own.

An icon whose drawing blurs when it's tiny brings a simpler one, `AppIcons.smallFileOf(app)`: Browser's is `icons/browser-small.svg`, with a filled planet.
Each file above and each tray `.ico` takes it wherever the tile is under 32 px wide, which in the `.icns` is its 16 and 32 px images; show it yourself when you show the SVG that small.

Each icon is built from its source in the repository's `icons/` folder; never edit or redraw a built icon.
`IconBuilder` is what builds them: it checks a source and returns the icon the package ships, and an app never needs it.

### Tray

The package also holds each app's tray icon in four states, at `@noldova/brand/icons/tray/<app>/`, under the names Noldova Desktop looks for in an app's `assets/icons/tray/`:

| State | Mark |
|---|---|
| `tray-idle` | none |
| `tray-unread` | a dot at the top right |
| `tray-running` | a ring at the bottom right |
| `tray-both` | the dot and the ring |

Each state comes in five files:

| File | Sizes | For |
|---|---|---|
| `tray-<state>.ico` | 16, 20, 24, 32, 40 and 48 px in one file | Windows: the app's icon, its glyph on its tile, with white marks on the tile |
| `tray-<state>.png` and `tray-<state>@2x.png` | 32 and 64 px | Linux: the same |
| `tray-<state>Template.png` and `tray-<state>Template@2x.png` | 16 and 32 px | The macOS menu bar: the glyph without its tile, its strokes a quarter wider, a glyph of filled outlines as it is, and one wider than the image shrunk to fit it, a template image in black with alpha, which macOS colours for the bar |

On Windows and Linux the tile reads on a light and a dark taskbar alike, so there are no `-light` files.
In a template image the marks are black, like the glyph.
The glyph is cut away around each mark, so the mark reads apart from it.
An app copies the files of the states it shows from `icons/tray/<app>/` into its `assets/icons/tray/`, and leaves out the rest.

`TrayBuilder` builds each state's SVG from the app's icon source, and the build checks each rendered image's size and that a template image's visible pixels are all black; an app never needs either.

### Glyphs

The package also holds each app's glyph alone, without its tile, for a site's header or another place that shows the glyph on the page's own background, at `@noldova/brand/icons/<app>-glyph-on-light.svg` and `-on-dark.svg`, `AppIcons.glyphFileOf(app, background)`:

| File | Ink | For |
|---|---|---|
| `icons/<app>-glyph-on-light.svg` | `#3b3b3b` | A light background |
| `icons/<app>-glyph-on-dark.svg` | `#ffffff` | A dark background |

Each is the icon's own glyph, built from its source with the tile taken away, in the wordmarks' ink for that background, and its view box ends at the edges of its strokes, so the glyph's edges are the image's and it lines up with text beside it.
Show it at its view box's proportions, such as Commitline's 192 by 232, and never recolour or redraw it.

### Logos

The package holds each logo twice, for a dark and for a light background, at `@noldova/brand/logos/<logo>-on-<dark or light>.svg`:

| Logo | On dark, white | On light, `#3b3b3b` |
|---|---|---|
| `Logo.NoldovaWordmark` | `logos/noldova-wordmark-on-dark.svg` | `logos/noldova-wordmark-on-light.svg` |
| `Logo.TeamRunWordmark` | `logos/teamrun-wordmark-on-dark.svg` | `logos/teamrun-wordmark-on-light.svg` |
| `Logo.CommitlineWordmark` | `logos/commitline-wordmark-on-dark.svg` | `logos/commitline-wordmark-on-light.svg` |
| `Logo.CommanderWordmark` | `logos/commander-wordmark-on-dark.svg` | `logos/commander-wordmark-on-light.svg` |

```ts
import { Background, Logo, Logos } from "@noldova/brand";

const url = import.meta.resolve(`@noldova/brand/${Logos.fileOf(Logo.TeamRunWordmark, Background.Dark)}`);
```

Show a logo with clear space of at least the height of its capital letters on every side, and at least 16 px tall; the repository's README and `TRADEMARKS.md` say the rest.
`LogoBuilder` builds the files from the repository's one source per logo, and an app never needs it.
The wordmarks are set in Noldova Sans Rounded by `WordmarkSetter`, with `NoldovaSansRounded` and `GlyphRounder`, which the repository's build uses and an app never needs.

## License

The package's code is licensed under the MIT License; the icons and logos are Noldova's trademarks and are not.
`LICENSE` says which files each covers, and the repository's `TRADEMARKS.md` says how others may use them.
