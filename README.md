# Brand

[![Code license: MIT](https://badgen.net/static/code%20license/MIT/blue)](LICENSE)

Noldova's brand assets in one place: the app icon group colours, one source glyph per app, with a small version of one that blurs when it's tiny, and the Noldova logos.
Each build checks them and turns them into the files the npm package `@noldova/brand` ships, which each app pins exactly: each icon as SVG, as PNG at every size an app or a site shows, as a Windows `.ico` and a macOS `.icns`, and as a macOS dock image; each logo as SVG.

## Icons

Every app icon is a white glyph on a rounded square in its group's colour, the same colour for every app in the group:

| Group | Colour |
|---|---|
| Agents | `#3b5bdb` |
| Developer tools | `#0c8a76` |
| Office | `#e8590c` |
| Communication | `#2f9e44` |
| Creative | `#c2255c` |
| Business | `#9c36b5` |
| Platform | `#495057` |
| Web, the apps that go to the web | `#7048e8` |

## Logos

`logos/` holds one SVG source for each logo: the Noldova, TeamRun, Commitline and Commander wordmarks; Noldova's one symbol is its icon, `icons/noldova.svg`.
The wordmarks are set in Noldova Sans Rounded, our own typeface, derived from Inter under the SIL Open Font License 1.1; its source is in [`fonts/noldova-sans-rounded/`](fonts/noldova-sans-rounded), with the licence.
Each is drawn in one colour, and the build makes a file for dark backgrounds, in white `#ffffff`, and one for light backgrounds, in `#3b3b3b`.

- **Clear space:** keep at least the height of a logo's capital letters, such as the "N" of Noldova, clear on every side of it, as [TRADEMARKS.md](TRADEMARKS.md) says, with no text, edge or other mark inside it.
- **Minimum size:** show a wordmark at least 16 px tall, the smallest size [TRADEMARKS.md](TRADEMARKS.md) allows an icon.
- Use the file for the background it sits on, as it is; never recolour, stretch or redraw a logo.

## Package

`@noldova/brand` exports the group colours, each app's icon and each logo, and ships Noldova Sans Rounded Bold as `fonts/noldova-sans-rounded-bold.otf` and `.woff2`, with its licence, `fonts/OFL.txt`; [its README](src/noldova.brand/README.md) shows how an app uses them.
The icons are TeamRun's, Commitline's, Desktop's, Terminal's, Commander's and Browser's, and Noldova's own, one SVG source each in [`icons/`](icons), and for Browser's a second, simpler one for tiles under 32 px, the logos are in [`logos/`](logos), and the colours are written once, in [`group-colours.ts`](src/noldova.brand/src/models/group-colours.ts).
[documents/ARCHITECTURE.md](documents/ARCHITECTURE.md) says how the package is built from them.

## Build and test

```bash
npm run build
```

```bash
npm test
```

`npm run build` installs the locked development packages, TypeScript, Node.js's type declarations, the test runner `@noldova/context.testing`, Playwright and the `pipelines` command of `@noldova/tools.pipelines.github`, when `node_modules` doesn't hold them, without running install scripts; installs Playwright's headless Chromium when it isn't installed; then that command builds, packs and installs the package, as `build.json` lists it, into `_build/` and `_packages/`.
The package takes its version from `version.json`.
After the compile, the build checks each source in `icons/` and `logos/` and writes the files the package ships beside its code: for each icon its SVG, for each app's icon its glyph alone as two SVGs, one for a light background and one for a dark one, in a view box measured to its strokes, and its PNG, `.ico`, `.icns` and dock images, which headless Chromium renders from that SVG at each size; for each logo two SVGs; and Noldova Sans Rounded Bold's OpenType and WOFF2 files, every character of the font's source rounded and kerned, which opentype.js, a development package only the build uses, and Node.js's own Brotli write; it fails, naming the file and the rule, when either folder holds anything but one source for each app, each icon's small version, Noldova's icon and each logo, or when a source breaks a rule `IconBuilder` or `LogoBuilder` checks, among them that it sets colours only by `fill` and `stroke` attributes in double quotes and gives every shape a fill.
Before the build, `npm run build` type-checks the build script in `src/noldova.brand/scripts/` against the package's code.
`npm test` compiles and runs the package's tests and fails unless they cover all of its source.

```bash
npm run wordmarks
```

After `npm run build`, `npm run wordmarks` sets each wordmark, and the "N" of Noldova's icon, in Noldova Sans Rounded and writes their sources in `logos/` and `icons/noldova.svg`; a test fails when a source isn't what it sets, so a change to the font's source or a wordmark's layout lands with the sources it writes.

## Checks

Every pull request into `main` must pass its checks before it merges.

| Check | What it verifies |
|---|---|
| Check / Linked issue | `.github/workflows/require-linked-issue.yml`, the "PR" workflow: the PR description has a standalone `Issue: #N`, `Issue #N` or closing reference, such as `Closes #N`, that names an issue in this repository. |
| Build and test / Linux x64, Windows x64, macOS arm64 | `.github/workflows/build-and-test.yml`, the "Build and test" workflow, calls `.github`'s shared `build-and-test.yml`, with one job for each of these targets, and on a push to `main` also for Linux arm64, Windows arm64 and macOS x64; on each: the Node.js and npm versions are the shared settings' ones; every tracked text file uses LF line endings and ends with one newline; `npm run build` builds the package, so each shipped icon and logo is built from its source, each PNG at its size, each logo's source draws in one colour, each icon's source draws the tile in its app's group colour, and every colour of its glyph keeps at least 3:1 contrast on that tile; `npm test` runs every test with the coverage gate, among them that `icons/` and `logos/` hold one source for each app, each icon's small version, Noldova's icon and each logo, that each wordmark's source and Noldova's icon's are what Noldova Sans Rounded sets, and that each icon and logo the installed package ships equals what its source builds; the build and the tests leave every tracked file unchanged; on Linux x64 a second build packs byte-identical archives; and the archives pass the release's check. |
| Build and test / All targets | Passes only when every target's job passes. |

The coverage gate has no exclusions: every line, branch and function of the package's source is covered.
`build.json`'s `testTimeoutMilliseconds`, the suite's hang limit, is 30000: a test that reaches it fails, named with what it waited for.
The slowest test, `WordmarkSetterTests.holdsEachWordmarkSourceAsTheFontSetsIt`, which sets all four wordmarks, took 39 to 99 ms on the Linux, Mac and Windows test machines, so the limit is far above three times it.

## Releases

`@noldova/brand` is published to npm from `main` by the release workflow, `.github/workflows/release-npm.yml`, "Release npm packages", which calls `.github`'s shared `release-npm.yml` with the version and the full hash of main's head.
The publish runs in the `release` environment, with provenance, through npm's trusted publishing and without a stored token, except the package's first publish, which takes the one-time token the `release` environment holds as `PUBLISH_TOKEN`: the shared workflow's publish job runs in that environment and reads it there.
Each version changes `version.json` in a pull request that writes the version's section of [CHANGELOG.md](CHANGELOG.md), from the pull requests merged since the previous version.
The release tags the commit `v<version>` first, before it builds or publishes; a version whose build or publish then fails keeps its tag, so releasing other changes needs a new version.

## License

The code is licensed under the MIT License. The icons and logos, and every file built from them, are not, and Noldova Sans Rounded's source and the font files built from it, `fonts/noldova-sans-rounded-bold.otf` and `.woff2` in the package, are licensed under the SIL Open Font License 1.1: [LICENSE](LICENSE) says which files each covers.

## Trademarks

The name "Noldova", its logos, and the names and icons of Noldova's apps are trademarks of Noldova, and no license here grants a right to them.
[TRADEMARKS.md](TRADEMARKS.md) says how others may use them, and what needs Noldova's permission.
