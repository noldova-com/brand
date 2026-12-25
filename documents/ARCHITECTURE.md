# Brand architecture

**Scope:** What the repository holds, how its package is built from the icon sources, and the rules only this repository has, on top of the organization's [standards](https://github.com/noldova-com/.github/blob/main/standards/AGENTS.md)

Noldova's [standards](https://github.com/noldova-com/.github/blob/main/standards/AGENTS.md) apply here in full.
This document holds only what is this repository's own.

## 1. What it holds

| Path | Holds | License |
|---|---|---|
| `icons/` | One SVG source for each app's icon, named after its `App` value, such as `icons/teamrun.svg`, the small version of an icon that brings one, `icons/browser-small.svg`, and Noldova's own, `icons/noldova.svg` | Reserved: Noldova's trademarks, as `LICENSE` and `TRADEMARKS.md` say |
| `logos/` | One SVG source for each logo, named after its `Logo` value, such as `logos/noldova-wordmark.svg` | Reserved, as `icons/` |
| `fonts/noldova-sans-rounded/` | `glyphs.json`, every character of Noldova Sans Bold, from Inter: the 240 outlines, their advances, the kerning and the metrics, and `OFL.txt`, their licence with the Inter Project Authors' and Noldova's copyright notices | SIL Open Font License 1.1 |
| `src/noldova.brand/` | The `@noldova/brand` package: the apps, the groups, the group colours, the code that checks and builds the icons, and the code that sets the wordmarks | MIT |
| `build.json`, `package.json`, `.github/` | The build and the checks | MIT |

The package ships the icons and logos it builds from `icons/` and `logos/`; every file built from a source is reserved as its source is.

## 2. The package

| Part | Owns |
|---|---|
| `enums/app.ts` | `App`, the apps with an icon here, each value its icon's file name |
| `enums/app-group.ts` | `AppGroup`, the eight groups |
| `enums/logo.ts` | `Logo`, the logos, each value its source's file name |
| `enums/background.ts` | `Background`, dark or light, the backgrounds a logo is built for |
| `models/group-colours.ts` | `GroupColours`, each group's colour, written in this file and nowhere else |
| `models/app-icons.ts` | `AppIcons`, each app's name, group, colour and built icon's path |
| `models/noldova-icon.ts` | `NoldovaIcon`, Noldova's own icon: its path, label, white tile, grey edge at each size, and the "N"'s colour and height |
| `models/logos.ts` | `Logos`, each logo's name, its source's path, each background's ink colour and each built file's path |
| `services/icon-builder.ts` | `IconBuilder`, which checks one icon's source and returns the icon the package ships |
| `models/glyph-bounds.ts` | `GlyphBounds`, the extent of an icon's glyph and its strokes, and the view box around it |
| `services/glyph-builder.ts` | `GlyphBuilder`, which returns an app's glyph alone, without its tile, in a background's ink, in a view box around its strokes |
| `services/logo-builder.ts` | `LogoBuilder`, which checks one logo's source and returns the file the package ships for a background |
| `models/built-file.ts` | `BuiltFile`, one file the package ships and the function that builds it from its source |
| `models/asset-source.ts` | `AssetSource`, one source in `icons/` or `logos/` and the `BuiltFile`s built from it |
| `services/brand-assets.ts` | `BrandAssets`, the build's plan: the source folders, every `AssetSource`, and the check that a folder holds exactly its sources |
| `models/point.ts` | `Point`, a point or a direction in a glyph's units |
| `models/segment.ts` | `Segment`, a piece of a contour: its length, directions, points, split, the share at a distance, the piece turned over and its path command |
| `models/line-segment.ts` | `LineSegment`, a straight `Segment` |
| `models/curve-segment.ts` | `CurveSegment`, a cubic Bézier `Segment` |
| `models/split-segment.ts` | `SplitSegment`, a `Segment`'s parts before and after a point |
| `models/glyph.ts` | `Glyph`, a glyph's contours, their area, the glyph's ink extent and the glyph turned over |
| `models/wordmark-layout.ts` | `WordmarkLayout`, a wordmark's letters, its view box and its baseline |
| `models/wordmark-letter.ts` | `WordmarkLetter`, a letter of a layout and the gap before its ink |
| `models/wordmarks.ts` | `Wordmarks`, each wordmark's layout and their cap height, written in this file and nowhere else |
| `services/glyph-rounder.ts` | `GlyphRounder`, which rounds a glyph's corners and stroke ends |
| `models/neighbours.ts`, `models/corner.ts`, `models/tip.ts`, `models/contour-run.ts`, `models/rounded-run.ts`, `models/run-end.ts`, `models/straight-edge.ts` | The rounder's own, which the package doesn't export: `Neighbours`, an item of a closed contour with those before and after it; `Corner`, a corner's turn, radius and side; `Tip`, a stroke end's tip; `ContourRun`, the segments from one corner to the next, joined smoothly, and how far its corner's arc may cut into them; `RoundedRun`, a run with that cut; `RunEnd`, a point and direction where a run is cut; `StraightEdge`, the two ends and direction of an edge straightened into a counter's tip |
| `services/noldova-sans-rounded.ts` | `NoldovaSansRounded`, which reads the font's source and gives each character rounded with its advance, the kerning and the metrics, and the wordmarks' letters, their "A" as the "V" turned over |
| `models/font-glyph.ts` | `FontGlyph`, a character of the font: its rounded glyph and its advance |
| `models/font-file-glyph.ts` | `FontFileGlyph`, a glyph as a font file holds it: its name, code points, advance and outline |
| `services/noldova-sans-rounded-files.ts` | `NoldovaSansRoundedFiles`, the font files' names, metadata, paths and glyphs, and the last changes to the OpenType file |
| `models/kerning-pair.ts` | `KerningPair`, the kerning between two characters |
| `models/sfnt-table.ts`, `models/sfnt-file.ts` | `SfntTable`, one table of an OpenType file; `SfntFile`, an OpenType file read into its tables, with a table added or patched, and written with each table's checksum and the file's |
| `services/gpos-writer.ts` | `GposWriter`, which writes the kerning as a `GPOS` table of pair adjustments, split into subtables that each stay within the format's offsets |
| `services/woff2-writer.ts` | `Woff2Writer`, which writes an OpenType file as WOFF2, its tables untransformed and compressed by the function it is given |
| `models/font-bytes.ts`, `models/pair-set.ts`, `models/pair-value.ts` | The font writers' own, which the package doesn't export: `FontBytes`, a growing big-endian byte buffer; `PairSet`, one first glyph's kerning pairs; `PairValue`, one pair's second glyph and its kerning |
| `services/wordmark-setter.ts` | `WordmarkSetter`, which sets a wordmark's source, and Noldova's icon's, in the font |
| `enums/raster-format.ts` | `RasterFormat`, PNG, ICO or ICNS, the formats of the files rendered from an icon |
| `models/rendered-image.ts` | `RenderedImage`, one PNG rendered at a size |
| `models/raster-image.ts` | `RasterImage`, one size of a raster file, the function that builds the SVG rendered at it, and the path of the source it's drawn from when that isn't the file's own |
| `models/raster-file.ts` | `RasterFile`, one PNG, `.ico` or `.icns` file the package ships, its images, and the check that it is given each of them at its size; each format is a class of its own |
| `models/png-file.ts` | `PngFile`, a PNG file, which holds its one image |
| `models/ico-file.ts` | `IcoFile`, a Windows icon file, which `IconContainers.ico` writes |
| `models/icns-file.ts` | `IcnsFile`, a macOS icon file, which `IconContainers.icns` writes |
| `models/icns-chunk.ts` | `IcnsChunk`, internal: one chunk of an `.icns` file, its type and its PNG, and its length with its header |
| `services/icon-containers.ts` | `IconContainers`, which writes the `.ico` and `.icns` containers around PNG images |
| `services/dock-icon.ts` | `DockIcon`, which draws an icon on the macOS dock grid with its shadow |
| `services/svg-text.ts` | `SvgText`, the `fill` and `stroke` values of an SVG's text, whether it sets paint any other way, its shapes with no fill, and its text without the space between tags, which both builders use |
| `exceptions/brand.exception.ts` | `BrandException`, a source that breaks a rule |

- The package's code imports only `@noldova/context.core`, a peer dependency, for its type checks, and not Node.js, so an app's browser bundle can take the colours and the paths.
- An icon's source is a 512 by 512 SVG: its `<svg>` tag carries the app's name as `aria-label`; its tile is `<rect width="512" height="512" rx="112" fill="<group colour>"/>`; its glyph is drawn in white, with round caps and joins and `stroke-width="32"`, or `"24"` for Commander's, whose glyph the Owner chose lighter, as the sources here are.
  A glyph may have sharp cuts where one part passes in front of another, as Browser's ring does before its planet: the cut ends follow the curve that cuts them, and the gap is at least 16 units, so it stays open at 32 px.
  Such a glyph is drawn as filled outlines, since a stroke's ends would be round and the builders take no mask or clip.
- An icon whose drawing blurs when it's tiny brings a small version, a source of its own that `IconBuilder` checks as it does the icon's; Browser's, which the Owner chose, is bigger and has a filled planet.
  `BrandAssets` draws every image whose tile is under 32 px wide from it, the dock images by their tile's own width, and each such `RasterImage` names it as its `path`; a macOS tray template keeps the icon's drawing, since its glyph is drawn 1.6 times as large without the tile.
- `IconBuilder` refuses a source whose `<svg>` tag isn't that one, whose tile isn't in its app's group colour, or whose glyph uses a `fill` or `stroke` that is neither `none` nor a colour with at least 3:1 contrast on the tile, by WCAG's relative luminance.
- `GlyphBuilder` builds an app's glyph from the icon's own source, as `IconBuilder.build` checks and returns it, with its tile taken away, so the glyph is the tile icon's own shapes; it paints every `fill` and `stroke` that isn't `none` in the logos' ink for the background, and its view box is `GlyphBounds`': each shape's exact extent, a curve's by where it turns, widened by half its stroke, rounded out to whole units. `GlyphBounds` measures `<circle>`, `<ellipse>`, `<rect>` and `<path>` of M, L, H, V, C and Z, moved by `translate` and turned by `rotate`, and refuses, naming it, any other shape, command or transform, a transformed `<g>`, a stroke without round caps and joins, attribute text other than `name="value"` pairs, or a closing tag that closes nothing, whose extent it would get wrong; a new icon drawn another way fails the build until `GlyphBounds` measures it.
- Noldova's icon belongs to no group: its tile is white, `<rect width="512" height="512" rx="112" fill="#ffffff"/>`, with an edge, a `#e0e0e0` stroke on a `<rect>` that the source draws for 512 px, 1 unit wide and inset by half a unit; its glyph is Noldova Sans Rounded's "N", the wordmark's, in the logos' on-light `#3b3b3b`, 216 units tall and centred, about as tall as the apps' glyphs, which `WordmarkSetter.buildNoldovaIcon` sets. `IconBuilder.buildNoldova` checks it as `build` checks an app's, the glyph's contrast against white included, and redraws the edge for the size it builds, 512 / size units wide and inset by half that, so the edge is one device pixel wide and wholly inside the tile; the build writes `icons/noldova.svg` for 512 px and `icons/noldova-<size>.svg` for 16, 32, 64 and 256 px.
- The wordmarks are set in Noldova Sans Rounded, our derivative of Inter under the SIL Open Font License 1.1: the capitals of Noldova Sans Bold, Noldova's Inter derivative, from `fonts/noldova-sans-rounded/glyphs.json`, rounded by `GlyphRounder` with an outer radius of 75 units of 1000, half a stem, and an inner one of 18, which every inner corner gets in full, except a counter's tip, an inner corner of more than 90 degrees such as the two inside the "N", which stays sharp, and whose edges run into it as straight lines, each in its own straight direction, so the stems' inner edges stay exactly vertical, as the Owner chose. Its "A" is the "V" turned over, with no crossbar, as the wordmarks had it. An edge runs straight into a counter's tip only when it bows by no more than 3 % of its length, so a curved edge, as in "$" or "ð", keeps its curve, and each contour is rounded by the side of it the glyph fills, so a shape inside a counter, as the "R" inside "®", is rounded as ink.
- The font files round every character of the source the same way, with the normal "A", crossbar and all; the turned "V" is the wordmarks' letter only.
- A wordmark's source in `logos/` is what `WordmarkSetter` sets: each letter scaled to a cap height of 190.844, on the baseline, the view box and, between each letter's ink and the next one's, the gap that the wordmarks had before, all in `Wordmarks`; Commander's takes the gap of a letter pair the others share, and 26.953, their median, for the rest. `npm run wordmarks`, after `npm run build`, writes every source, and `icons/noldova.svg`, from the built package, and a test fails when a source differs from what it sets, so neither a wordmark nor Noldova's "N" is drawn by hand.
- The OFL covers the font's source, not the wordmarks drawn with it, which are Noldova's trademarks; the font's name doesn't use Inter's, and the package ships the font files with the licence, but not the source.
- A logo's source starts with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="`, holds the name it reads as its `<title>`, and draws in `currentColor` alone; `LogoBuilder` refuses any other, and writes the background's ink, white on dark and `#3b3b3b`, the components' text colour, on light, in place of `currentColor`.
- Both builders read paint only from `fill` and `stroke` attributes in double quotes, so they refuse a source that sets a colour any other way, by a `style` attribute, a `<style>` element, single quotes, `color` or `stop-color`, and a source that draws a shape, `<path>`, `<rect>`, `<circle>`, `<ellipse>`, `<polygon>`, `<polyline>` or `<text>`, with no `fill` on itself or an ancestor, which SVG paints black; a stroked shape says `fill="none"`.
- A new app gets its `App` value, its name and group in `AppIcons`, and its source in `icons/`, in one change; a group's colour changes only by the Owner's decision.

## 3. The build

- `build.json` lists the one package, with `src/noldova.brand/scripts/build-assets.ts` as its `post` script, which the `pipelines` build runs after the compile, with the package's source and build folders.
- The script loads the compiled package from the build folder and only reads and writes: `BrandAssets.checkFolder` checks that `icons/` holds exactly one source for each `App`, each small version `AppIcons.smallFileOf` names and Noldova's, and `logos/` one for each `Logo`, and the script writes each `BuiltFile` of `BrandAssets.sources` into the package's `icons/` or `logos/` folder, so the archive holds them; the package's tests check the same plan.
- The script is TypeScript, which Node.js runs by stripping its types; `npm run build` type-checks it first with `src/noldova.brand/scripts/tsconfig.json`, against the package's code.
- It fails with one line, the rule and the file, and no stack trace, for a source the builder refuses.
- After the icons and logos, the script's `FontFiles` builds Noldova Sans Rounded Bold from `fonts/noldova-sans-rounded/glyphs.json`, and only reads, calls and writes: `NoldovaSansRoundedFiles` holds the font's names, metadata and paths and its glyphs, a `.notdef` box first and then every character rounded as the wordmarks' letters are, with the normal "A", each named after its one code point; opentype.js 1.3.4, a development package the build alone uses, writes the CFF OpenType file from them; `NoldovaSansRoundedFiles.finish` marks `head` bold, sets its modified date to its fixed created date, which opentype.js would set to the time of the build, so two builds write the same bytes, and adds `GposWriter`'s kerning; `Woff2Writer` writes the WOFF2 file with Node.js's own Brotli at its font mode and highest quality, every table with the null transform. The package ships `fonts/noldova-sans-rounded-bold.otf`, `fonts/noldova-sans-rounded-bold.woff2` and `fonts/OFL.txt`.
- The built SVG is the source with the space between its tags removed.
- Each icon's `AssetSource` also lists its `RasterFile`s: `icons/<icon>-<size>.png` at 16, 32, 48, 64, 128, 180, 256, 512 and 1024 px; `icons/<icon>.ico` with 16, 24, 32, 48, 64, 128 and 256 px; `icons/<icon>-favicon.ico` with 16, 32 and 48 px; `icons/<icon>-dock-<size>.png` at 512 and 1024 px; and `icons/<icon>.icns` with the dock images at 16 to 1024 px. Noldova's icon renders each size from the SVG built for it, so its edge stays one pixel.
- The script renders each image's SVG in headless Chromium, through Playwright, at its size directly and never by scaling another size, and takes it as a PNG with a transparent background; the script's `SvgRenderer` owns the browser and its page, launches them, renders each SVG and closes them; `RasterFile.write` refuses images of any other sizes, `PngFile`, `IcoFile` and `IcnsFile` each write their own format, and `IconContainers` writes each `.ico` as a 6-byte header, a 16-byte entry per size and each image's PNG, and each `.icns` as `icns`, its length and one chunk per image type, each holding its PNG.
- `DockIcon` follows Apple's macOS icon grid: on a 1024 canvas the tile is 824 wide, inset by 100, with corners of 112 / 512 of its width, over a shadow of the same tile, 10 lower, black at 30 % and blurred by 5; the icon itself is drawn unfiltered, so its colours stay exact.
- Chromium's rasteriser differs a little between operating systems, so a PNG's bytes may differ between them; the tests check each PNG's size, its transparent corners and its tile's colour, and the package is packed and published from Linux.
- The tests check that each icon and logo the installed package ships equals what its source builds now, so a source changed after a build, or a shipped file changed by hand, fails them.
