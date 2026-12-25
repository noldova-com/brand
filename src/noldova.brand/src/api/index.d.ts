/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * An app with an icon in this package.
 *
 * @remarks
 * Each value is also the base name of the app's built icon, such as `icons/teamrun.svg`.
 *
 * @example
 * ```ts
 * import { App, AppIcons } from "@noldova/brand";
 *
 * const file = AppIcons.fileOf(App.TeamRun); // "icons/teamrun.svg"
 * ```
 */
export declare enum App {
  TeamRun = "teamrun",
  Commitline = "commitline",
  Desktop = "desktop",
  Terminal = "terminal",
  Commander = "commander",
  Browser = "browser"
}

/**
 * A group of apps; every app in a group shares its group's tile colour.
 *
 * @example
 * ```ts
 * import { AppGroup, GroupColours } from "@noldova/brand";
 *
 * const colour = GroupColours.of(AppGroup.DeveloperTools); // "#0c8a76"
 * ```
 */
export declare enum AppGroup {
  Agents = "agents",
  DeveloperTools = "developer-tools",
  Office = "office",
  Communication = "communication",
  Creative = "creative",
  Business = "business",
  Platform = "platform",
  Web = "web"
}

/**
 * The failure of an icon source that breaks the icons' rules, thrown by {@link IconBuilder.build}.
 *
 * @example
 * ```ts
 * import { App, BrandException, IconBuilder } from "@noldova/brand";
 *
 * try {
 *   new IconBuilder().build(App.TeamRun, "<svg/>");
 * }
 * catch (exception) {
 *   if (exception instanceof BrandException)
 *     console.error(exception.message);
 * }
 * ```
 */
export declare class BrandException extends Error {
  /**
   * The class's name, `"BrandException"`, which a log shows.
   */
  public override readonly name: string;

  /**
   * Creates the failure.
   *
   * @param message What is wrong and what the rule is, in one sentence.
   *
   * @example
   * ```ts
   * import { BrandException } from "@noldova/brand";
   *
   * const failure = new BrandException("The TeamRun icon's source must draw its tile.");
   * ```
   */
  public constructor(message: string);
}

/**
 * Each app's name, group, tile colour and built icon.
 *
 * @example
 * ```ts
 * import { App, AppIcons } from "@noldova/brand";
 *
 * const colour = AppIcons.colourOf(App.Desktop); // "#495057"
 * ```
 */
export declare class AppIcons {
  /**
   * Gives an app's name as people read it.
   *
   * @param app The app.
   * @returns The app's name, such as `"TeamRun"`, which its icon's source also carries as its label.
   *
   * @example
   * ```ts
   * import { App, AppIcons } from "@noldova/brand";
   *
   * const name = AppIcons.nameOf(App.TeamRun); // "TeamRun"
   * ```
   */
  public static nameOf(app: App): string;

  /**
   * Gives the group an app belongs to.
   *
   * @param app The app.
   * @returns The app's group, such as {@link AppGroup.DeveloperTools} for {@link App.Terminal} and {@link AppGroup.Web} for {@link App.Browser}.
   *
   * @example
   * ```ts
   * import { App, AppGroup, AppIcons } from "@noldova/brand";
   *
   * const isWeb = AppIcons.groupOf(App.Browser) === AppGroup.Web; // true
   * ```
   */
  public static groupOf(app: App): AppGroup;

  /**
   * Gives the colour of an app's tile, its group's colour.
   *
   * @param app The app.
   * @returns The colour as `#` and six lowercase hexadecimal digits, such as `"#3b5bdb"`.
   *
   * @example
   * ```ts
   * import { App, AppIcons } from "@noldova/brand";
   *
   * const colour = AppIcons.colourOf(App.TeamRun); // "#3b5bdb"
   * ```
   */
  public static colourOf(app: App): string;

  /**
   * Gives the path of an app's built icon inside this package.
   *
   * @param app The app.
   * @returns The path from the package's root, with `/` between its parts, such as `"icons/teamrun.svg"`; the package exports it as `@noldova/brand/icons/teamrun.svg`.
   *
   * @example
   * ```ts
   * import { App, AppIcons } from "@noldova/brand";
   *
   * const url = import.meta.resolve(`@noldova/brand/${AppIcons.fileOf(App.Commitline)}`);
   * ```
   */
  public static fileOf(app: App): string;

  /**
   * Gives the path of the simpler version of an app's icon, drawn for a tile under 32 pixels wide, where the icon's own drawing would blur.
   *
   * @param app The app.
   * @returns The path from the package's root, such as `"icons/browser-small.svg"`, or `null` for an app whose one drawing reads at every size.
   *
   * @example
   * ```ts
   * import { App, AppIcons } from "@noldova/brand";
   *
   * const file = AppIcons.smallFileOf(App.Browser) ?? AppIcons.fileOf(App.Browser); // "icons/browser-small.svg"
   * ```
   */
  public static smallFileOf(app: App): string | null;

  /**
   * Gives the path of an app's built glyph alone, without its tile, inside this package.
   *
   * @param app The app.
   * @param background The background the glyph is shown on: the file for a light one draws it in `#3b3b3b`, and for a dark one in `#ffffff`.
   * @returns The path from the package's root, with `/` between its parts, such as `"icons/commitline-glyph-on-light.svg"`; the package exports it as
   * `@noldova/brand/icons/commitline-glyph-on-light.svg`.
   *
   * @example
   * ```ts
   * import { App, AppIcons, Background } from "@noldova/brand";
   *
   * const url = import.meta.resolve(`@noldova/brand/${AppIcons.glyphFileOf(App.Commitline, Background.Dark)}`);
   * ```
   */
  public static glyphFileOf(app: App, background: Background): string;
}

/**
 * Each group's tile colour, the one place the colours are written.
 *
 * @remarks
 * A group's colour changes only by the Owner's decision, and the change reaches every app in the group in one release.
 *
 * @example
 * ```ts
 * import { AppGroup, GroupColours } from "@noldova/brand";
 *
 * const colour = GroupColours.of(AppGroup.Platform); // "#495057"
 * ```
 */
export declare class GroupColours {
  /**
   * Gives a group's tile colour.
   *
   * @param group The group.
   * @returns The colour as `#` and six lowercase hexadecimal digits, such as `"#3b5bdb"` for {@link AppGroup.Agents}.
   *
   * @example
   * ```ts
   * import { AppGroup, GroupColours } from "@noldova/brand";
   *
   * const colour = GroupColours.of(AppGroup.Agents); // "#3b5bdb"
   * ```
   */
  public static of(group: AppGroup): string;
}

/**
 * Noldova's own icon: the "N" of Noldova Sans Rounded on a white tile with a light grey edge; it belongs to no group.
 *
 * @example
 * ```ts
 * import { NoldovaIcon } from "@noldova/brand";
 *
 * const url = import.meta.resolve(`@noldova/brand/${NoldovaIcon.file}`);
 * ```
 */
export declare class NoldovaIcon {
  /**
   * The colour of the tile's 1 px edge, `"#e0e0e0"`, which keeps the white tile visible on a light background.
   */
  public static readonly edgeColour: string;

  /**
   * The path of the built icon inside this package, `"icons/noldova.svg"`, which the package exports as `@noldova/brand/icons/noldova.svg`;
   * its edge is 1 pixel wide at 512 px, so a smaller icon uses {@link NoldovaIcon.fileAt} for its size.
   */
  public static readonly file: string;

  /**
   * The colour of the "N", `"#3b3b3b"`, the logos' colour on a light background, {@link Logos.inkOn} for {@link Background.Light}.
   */
  public static readonly glyphColour: string;

  /**
   * The height of the "N" in the 512 by 512 source, `216`, about as tall as the apps' glyphs; {@link WordmarkSetter.buildNoldovaIcon}
   * sets it at this height, centred.
   */
  public static readonly glyphHeight: number;

  /**
   * The name the icon's source carries as its label, `"Noldova"`.
   */
  public static readonly label: string;

  /**
   * The sizes, in pixels, the package ships a file of its own for, `[16, 32, 64, 256]`, each with its edge exactly 1 device pixel wide.
   */
  public static readonly sizes: readonly number[];

  /**
   * The size, in pixels, of the icon's source and view box, `512`, which `icons/noldova.svg` is built for.
   */
  public static readonly sourceSize: number;

  /**
   * The colour of the tile, `"#ffffff"`.
   */
  public static readonly tileColour: string;

  /**
   * Gives the path of the built icon for one size inside this package.
   *
   * @param size The size the icon is shown at, in pixels, one of {@link NoldovaIcon.sizes}.
   * @returns The path from the package's root, such as `"icons/noldova-32.svg"`; a size the package ships no file for gives a path it doesn't hold.
   *
   * @example
   * ```ts
   * import { NoldovaIcon } from "@noldova/brand";
   *
   * const url = import.meta.resolve(`@noldova/brand/${NoldovaIcon.fileAt(32)}`);
   * ```
   */
  public static fileAt(size: number): string;

  /**
   * Gives the tile's edge for one size: a `<rect>` stroked in {@link NoldovaIcon.edgeColour}, 512 / size units wide and inset by
   * half that, so it is one device pixel wide and wholly inside the tile.
   *
   * @param size The size the icon is shown at, in pixels, a whole number from 1.
   * @returns The `<rect>` element, its numbers with at most three decimals.
   *
   * @example
   * ```ts
   * import { NoldovaIcon } from "@noldova/brand";
   *
   * const edge = NoldovaIcon.edgeAt(512); // '<rect x="0.5" y="0.5" width="511" height="511" rx="111.5" fill="none" stroke="#e0e0e0" stroke-width="1"/>'
   * ```
   */
  public static edgeAt(size: number): string;
}

/**
 * Checks an icon's source and builds the icon the package ships from it.
 *
 * @remarks
 * The repository's build runs it on each source in `icons/`; an app never needs it to show an icon.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { App, IconBuilder } from "@noldova/brand";
 *
 * const built = new IconBuilder().build(App.Terminal, await readFile("icons/terminal.svg", "utf8"));
 * ```
 */
export declare class IconBuilder {
  /**
   * Checks an app's icon source and builds its shipped SVG.
   *
   * @param app The app the source draws.
   * @param source The source's SVG text: it starts with the `<svg>` tag of a 512 by 512 view box labelled with the app's name, draws the tile as
   * `<rect width="512" height="512" rx="112" fill="<group colour>"/>`, and draws the glyph in colours each at least 3:1 against the tile, or `none`.
   * @returns The built SVG: the source with the space between its tags removed and no space at its ends.
   * @throws {@link BrandException} synchronously, when the source starts with another tag, sets a colour other than by a `fill` or `stroke` attribute in double quotes (a `style` attribute, a `<style>` element, single quotes,
   * `color` or `stop-color`), draws a shape with no `fill` on itself or an ancestor, which SVG paints black, lacks the tile in the app's
   * group colour, or its glyph uses a value that is not `none` nor a lowercase `#rrggbb` colour, or a colour under 3:1 against the tile.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { App, IconBuilder } from "@noldova/brand";
   *
   * const source = await readFile("icons/desktop.svg", "utf8");
   * const built = new IconBuilder().build(App.Desktop, source);
   * // @ts-expect-error
   * new IconBuilder().build("desktop", source);
   * ```
   */
  public build(app: App, source: string): string;

  /**
   * Checks Noldova's icon source and builds its shipped SVG for one size.
   *
   * @param source The source's SVG text: it starts with the `<svg>` tag of a 512 by 512 view box labelled `Noldova`, draws the white tile
   * `<rect width="512" height="512" rx="112" fill="#ffffff"/>` and its edge for 512 px,
   * `<rect x="0.5" y="0.5" width="511" height="511" rx="111.5" fill="none" stroke="#e0e0e0" stroke-width="1"/>`, and draws the glyph in
   * colours each at least 3:1 against white, or `none`.
   * @param size The size the built icon is shown at, in pixels, a whole number from 1; 512 when left out.
   * @returns The built SVG: the source with the space between its tags removed, no space at its ends, and its edge redrawn for the size,
   * 512 / size units wide and inset by half that, so it is 1 device pixel wide and lies wholly inside the tile.
   * @throws {@link BrandException} synchronously, when the size isn't a whole number from 1, or the source starts with another tag, sets a colour other than by a `fill` or `stroke` attribute in double quotes (a `style` attribute, a `<style>` element, single quotes,
   * `color` or `stop-color`), draws a shape with no `fill` on itself or an ancestor, which SVG paints black,
   * lacks the tile or its edge, or its glyph uses a value that is not `none` nor a lowercase `#rrggbb` colour, or a colour under 3:1 against white.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { IconBuilder, NoldovaIcon } from "@noldova/brand";
   *
   * const source = await readFile(NoldovaIcon.file, "utf8");
   * const at32 = new IconBuilder().buildNoldova(source, 32);
   * ```
   */
  public buildNoldova(source: string, size?: number): string;
}

/**
 * A logo in this package.
 *
 * @remarks
 * Each value is also its source's base name, such as `logos/teamrun-wordmark.svg`.
 *
 * @example
 * ```ts
 * import { Background, Logo, Logos } from "@noldova/brand";
 *
 * const file = Logos.fileOf(Logo.NoldovaWordmark, Background.Light); // "logos/noldova-wordmark-on-light.svg"
 * ```
 */
export declare enum Logo {
  NoldovaWordmark = "noldova-wordmark",
  TeamRunWordmark = "teamrun-wordmark",
  CommitlineWordmark = "commitline-wordmark",
  CommanderWordmark = "commander-wordmark"
}

/**
 * The kind of background a logo is shown on; each logo ships one file for each.
 *
 * @example
 * ```ts
 * import { Background, Logos } from "@noldova/brand";
 *
 * const ink = Logos.inkOn(Background.Dark); // "#ffffff"
 * ```
 */
export declare enum Background {
  Dark = "dark",
  Light = "light"
}

/**
 * Each logo's name, its source, and its built file for each background.
 *
 * @example
 * ```ts
 * import { Background, Logo, Logos } from "@noldova/brand";
 *
 * const url = import.meta.resolve(`@noldova/brand/${Logos.fileOf(Logo.TeamRunWordmark, Background.Dark)}`);
 * ```
 */
export declare class Logos {
  /**
   * Gives what a logo reads, the name its source carries as its title.
   *
   * @param logo The logo.
   * @returns The name, such as `"Noldova"` for {@link Logo.NoldovaWordmark}.
   *
   * @example
   * ```ts
   * import { Logo, Logos } from "@noldova/brand";
   *
   * const name = Logos.nameOf(Logo.CommitlineWordmark); // "Commitline"
   * ```
   */
  public static nameOf(logo: Logo): string;

  /**
   * Gives the colour a logo is drawn in on a background.
   *
   * @param background The kind of background.
   * @returns The colour as `#` and six lowercase hexadecimal digits: `"#ffffff"` on dark, `"#3b3b3b"` on light.
   *
   * @example
   * ```ts
   * import { Background, Logos } from "@noldova/brand";
   *
   * const ink = Logos.inkOn(Background.Light); // "#3b3b3b"
   * ```
   */
  public static inkOn(background: Background): string;

  /**
   * Gives the path of a logo's source in the repository.
   *
   * @param logo The logo.
   * @returns The path from the repository's root, such as `"logos/noldova-wordmark.svg"`; the package doesn't ship sources.
   *
   * @example
   * ```ts
   * import { Logo, Logos } from "@noldova/brand";
   *
   * const source = Logos.sourceOf(Logo.NoldovaWordmark); // "logos/noldova-wordmark.svg"
   * ```
   */
  public static sourceOf(logo: Logo): string;

  /**
   * Gives the path of a logo's built file for a background inside this package.
   *
   * @param logo The logo.
   * @param background The kind of background the file is for.
   * @returns The path from the package's root, such as `"logos/teamrun-wordmark-on-dark.svg"`; the package exports it as
   * `@noldova/brand/logos/teamrun-wordmark-on-dark.svg`.
   *
   * @example
   * ```ts
   * import { Background, Logo, Logos } from "@noldova/brand";
   *
   * const file = Logos.fileOf(Logo.CommitlineWordmark, Background.Light); // "logos/commitline-wordmark-on-light.svg"
   * ```
   */
  public static fileOf(logo: Logo, background: Background): string;
}

/**
 * Checks a logo's source and builds the file the package ships for each background.
 *
 * @remarks
 * The repository's build runs it on each source in `logos/`; an app never needs it to show a logo.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { Background, Logo, LogoBuilder } from "@noldova/brand";
 *
 * const built = new LogoBuilder().build(Logo.NoldovaWordmark, Background.Dark, await readFile("logos/noldova-wordmark.svg", "utf8"));
 * ```
 */
export declare class LogoBuilder {
  /**
   * Checks a logo's source and builds its file for a background.
   *
   * @param logo The logo the source draws.
   * @param background The kind of background the built file is for.
   * @param source The source's SVG text: it starts with an `<svg>` tag whose first attributes are `xmlns` and `viewBox`, holds the
   * logo's name as its `<title>`, and draws in `currentColor` alone, every other `fill` and `stroke` being `none`.
   * @returns The built SVG: the source with the space between its tags removed, no space at its ends, and every `currentColor` value
   * replaced by {@link Logos.inkOn} for the background.
   * @throws {@link BrandException} synchronously, when the source starts with another tag, sets a colour other than by a `fill` or `stroke` attribute in double quotes (a `style` attribute, a `<style>` element, single quotes,
   * `color` or `stop-color`), draws a shape with no `fill` on itself or an ancestor, which SVG paints black,
   * lacks its title, or uses a `fill` or `stroke` other than `currentColor` and `none`.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { Background, Logo, LogoBuilder } from "@noldova/brand";
   *
   * const source = await readFile("logos/teamrun-wordmark.svg", "utf8");
   * const onLight = new LogoBuilder().build(Logo.TeamRunWordmark, Background.Light, source);
   * // @ts-expect-error
   * new LogoBuilder().build(Logo.TeamRunWordmark, "light", source);
   * ```
   */
  public build(logo: Logo, background: Background, source: string): string;
}

/**
 * One file the package ships, built from a source in the repository.
 */
export declare class BuiltFile {
  /**
   * The built file's path inside this package, such as `"icons/noldova-32.svg"`.
   */
  public readonly path: string;

  /**
   * Makes a built file from its path and the function that builds it.
   *
   * @param path The built file's path inside this package.
   * @param builder Builds the file's text from its source's text, throwing {@link BrandException} when the source breaks a rule.
   *
   * @example
   * ```ts
   * import { App, BuiltFile, IconBuilder } from "@noldova/brand";
   *
   * const file = new BuiltFile("icons/desktop.svg", (source: string) => new IconBuilder().build(App.Desktop, source));
   * ```
   */
  public constructor(path: string, builder: (source: string) => string);

  /**
   * Builds the file's text.
   *
   * @param source The source's SVG text.
   * @returns The text the package ships at {@link BuiltFile.path}.
   * @throws {@link BrandException} synchronously, when the builder refuses the source.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { BrandAssets } from "@noldova/brand";
   *
   * for (const asset of new BrandAssets().sources()) {
   *   const source = await readFile(asset.path, "utf8");
   *   const built = asset.builtFiles.map(t => t.build(source));
   * }
   * ```
   */
  public build(source: string): string;
}

/**
 * One source in the repository, with the files the package ships from it.
 */
export declare class AssetSource {
  /**
   * The files built from the source.
   */
  public readonly builtFiles: readonly BuiltFile[];

  /**
   * The repository folder that holds the source, `"icons"` or `"logos"`.
   */
  public readonly folder: string;

  /**
   * The PNG, ICO and ICNS files rendered from the source: an icon's; none for a logo.
   */
  public readonly rasterFiles: readonly RasterFile[];

  /**
   * The source's path from the repository's root, such as `"logos/teamrun-wordmark.svg"`.
   */
  public readonly path: string;

  /**
   * Makes a source from its folder, its path and the files built from it.
   *
   * @param folder The repository folder that holds the source.
   * @param path The source's path from the repository's root.
   * @param builtFiles The files built from the source.
   * @param rasterFiles The PNG, ICO and ICNS files rendered from the source; none when left out.
   *
   * @example
   * ```ts
   * import { AssetSource, BuiltFile } from "@noldova/brand";
   *
   * const source = new AssetSource("icons", "icons/desktop.svg", [new BuiltFile("icons/desktop.svg", (text: string) => text)]);
   * ```
   */
  public constructor(folder: string, path: string, builtFiles: readonly BuiltFile[], rasterFiles?: readonly RasterFile[]);
}

/**
 * The plan of the package's build: which folders hold the sources, which sources they hold, and the files each builds; the build script
 * only reads and writes the files it names.
 */
export declare class BrandAssets {
  /**
   * Gives the repository folders that hold the sources.
   *
   * @returns `["icons", "logos"]`.
   *
   * @example
   * ```ts
   * import { BrandAssets } from "@noldova/brand";
   *
   * const folders = new BrandAssets().folders();
   * ```
   */
  public folders(): string[];

  /**
   * Gives every source, each app's icon and its small version, Noldova's icon and each logo, with the files built from it: one per app icon, Noldova's icon
   * at 512 px and at each of {@link NoldovaIcon.sizes}, and each logo on each {@link Background}.
   *
   * @returns The sources, in the order of {@link App}, an icon's small version after it, then Noldova's icon, then the order of {@link Logo}.
   *
   * @example
   * ```ts
   * import { BrandAssets } from "@noldova/brand";
   *
   * const paths = new BrandAssets().sources().flatMap(t => t.builtFiles.map(f => f.path));
   * ```
   */
  public sources(): AssetSource[];

  /**
   * Checks that a folder holds exactly the sources {@link BrandAssets.sources} names for it, so no source is missing or left unbuilt.
   *
   * @param folder One of {@link BrandAssets.folders}.
   * @param fileNames The names of the files the folder holds, without the folder.
   * @throws {@link BrandException} synchronously, when the folder holds a file too many or too few, naming the files it must hold and those it holds.
   *
   * @example
   * ```ts
   * import { readdir } from "node:fs/promises";
   *
   * import { BrandAssets } from "@noldova/brand";
   *
   * new BrandAssets().checkFolder("logos", await readdir("logos"));
   * ```
   */
  public checkFolder(folder: string, fileNames: readonly string[]): void;
}

/**
 * A point, or a direction, in a glyph's units, with y growing upward as in a font.
 *
 * @example
 * ```ts
 * import { Point } from "@noldova/brand";
 *
 * const middle = new Point(0, 0).toward(new Point(10, 20), 0.5); // (5, 10)
 * ```
 */
export declare class Point {
  /** The horizontal coordinate. */
  public readonly x: number;
  /** The vertical coordinate, growing upward. */
  public readonly y: number;

  /**
   * Makes a point.
   *
   * @param x The horizontal coordinate.
   * @param y The vertical coordinate, growing upward.
   *
   * @example
   * ```ts
   * import { Point } from "@noldova/brand";
   *
   * const corner = new Point(66, 728);
   * ```
   */
  public constructor(x: number, y: number);

  /** The distance from the origin; for a direction, its length. */
  public get length(): number;

  /**
   * Adds another point, as a vector.
   *
   * @param other The point to add.
   * @returns The sum.
   *
   * @example
   * ```ts
   * import { Point } from "@noldova/brand";
   *
   * const moved = new Point(1, 2).plus(new Point(3, 4)); // (4, 6)
   * ```
   */
  public plus(other: Point): Point;

  /**
   * Subtracts another point, as a vector.
   *
   * @param other The point to subtract.
   * @returns The difference, the direction from `other` to this point.
   *
   * @example
   * ```ts
   * import { Point } from "@noldova/brand";
   *
   * const step = new Point(4, 6).minus(new Point(1, 2)); // (3, 4), 5 long
   * ```
   */
  public minus(other: Point): Point;

  /**
   * Scales the point from the origin.
   *
   * @param factor The scale.
   * @returns The scaled point.
   *
   * @example
   * ```ts
   * import { Point } from "@noldova/brand";
   *
   * const reversed = new Point(3, 4).times(-1); // (-3, -4)
   * ```
   */
  public times(factor: number): Point;

  /**
   * Gives the point a share of the way to another.
   *
   * @param other The point to go toward.
   * @param share How far, 0 for this point and 1 for `other`.
   * @returns The point between them.
   *
   * @example
   * ```ts
   * import { Point } from "@noldova/brand";
   *
   * const quarter = new Point(0, 0).toward(new Point(8, 0), 0.25); // (2, 0)
   * ```
   */
  public toward(other: Point, share: number): Point;

  /**
   * Gives the direction of this vector, 1 long.
   *
   * @returns The unit vector; for a zero vector, both coordinates are `NaN`.
   *
   * @example
   * ```ts
   * import { Point } from "@noldova/brand";
   *
   * const direction = new Point(3, 4).unit(); // (0.6, 0.8)
   * ```
   */
  public unit(): Point;

  /**
   * Gives the z part of the cross product with another vector: positive when `other` turns counter-clockwise from this one.
   *
   * @param other The other vector.
   * @returns `x * other.y - y * other.x`.
   *
   * @example
   * ```ts
   * import { Point } from "@noldova/brand";
   *
   * const turn = new Point(1, 0).cross(new Point(0, 1)); // 1, a left turn
   * ```
   */
  public cross(other: Point): number;

  /**
   * Gives the dot product with another vector.
   *
   * @param other The other vector.
   * @returns `x * other.x + y * other.y`.
   *
   * @example
   * ```ts
   * import { Point } from "@noldova/brand";
   *
   * const square = new Point(3, 4).dot(new Point(3, 4)); // 25
   * ```
   */
  public dot(other: Point): number;
}

/**
 * One piece of a glyph's contour: a {@link LineSegment} or a {@link CurveSegment}.
 *
 * @example
 * ```ts
 * import { LineSegment, Point } from "@noldova/brand";
 * import type { Segment } from "@noldova/brand";
 *
 * const stem: Segment = new LineSegment(new Point(66, 0), new Point(66, 728));
 * const length = stem.length; // 728
 * ```
 */
export declare abstract class Segment {
  /** Where it starts. */
  public readonly start: Point;
  /** Where it ends. */
  public readonly end: Point;

  protected constructor(start: Point, end: Point);

  /** Its length. */
  public abstract get length(): number;

  /** Its direction where it starts, 1 long. */
  public abstract get startDirection(): Point;

  /** Its direction where it ends, 1 long. */
  public abstract get endDirection(): Point;

  /**
   * Gives the point at a share of its parameter.
   *
   * @param share From 0, its start, to 1, its end.
   * @returns The point.
   *
   * @example
   * ```ts
   * import { LineSegment, Point } from "@noldova/brand";
   *
   * const middle = new LineSegment(new Point(0, 0), new Point(10, 0)).at(0.5); // (5, 0)
   * ```
   */
  public abstract at(share: number): Point;

  /**
   * Gives its direction at a share of its parameter.
   *
   * @param share From 0, its start, to 1, its end.
   * @returns The direction, 1 long.
   *
   * @example
   * ```ts
   * import { CurveSegment, Point } from "@noldova/brand";
   *
   * const across = new CurveSegment(new Point(0, 0), new Point(0, 10), new Point(10, 10), new Point(10, 0)).directionAt(0.5); // (1, 0)
   * ```
   */
  public abstract directionAt(share: number): Point;

  /**
   * Splits it in two at a share of its parameter.
   *
   * @param share From 0 to 1.
   * @returns The part before the point and the part after it, of its own kind, together drawing the same path.
   *
   * @example
   * ```ts
   * import { LineSegment, Point } from "@noldova/brand";
   *
   * const first = new LineSegment(new Point(0, 0), new Point(10, 0)).split(0.3).before; // (0, 0) to (3, 0)
   * ```
   */
  public abstract split(share: number): SplitSegment;

  /**
   * Gives the share of its parameter at a distance along it.
   *
   * @param distance How far along it to go.
   * @param fromEnd Whether to measure from its end rather than from its start.
   * @returns The share.
   *
   * @example
   * ```ts
   * import { LineSegment, Point } from "@noldova/brand";
   *
   * const share = new LineSegment(new Point(0, 0), new Point(10, 0)).shareAt(2, true); // 0.8
   * ```
   */
  public abstract shareAt(distance: number, fromEnd: boolean): number;

  /**
   * Turns it over a horizontal line, for a glyph turned upside down.
   *
   * @param height The glyph's height: a point at y goes to height - y.
   * @returns The segment turned over and run backward, so a turned contour keeps its winding.
   *
   * @example
   * ```ts
   * import { LineSegment, Point } from "@noldova/brand";
   *
   * const turned = new LineSegment(new Point(0, 0), new Point(10, 100)).turnedOver(728); // (10, 628) to (0, 728)
   * ```
   */
  public abstract turnedOver(height: number): Segment;

  /**
   * Gives the SVG path command that draws it from its start.
   *
   * @param place Writes a point as the command's coordinates.
   * @returns `L` and its end for a line; `C`, its control points and its end for a curve.
   *
   * @example
   * ```ts
   * import { LineSegment, Point } from "@noldova/brand";
   *
   * const command = new LineSegment(new Point(0, 0), new Point(10, 0)).pathCommand(t => `${t.x} ${t.y}`); // "L10 0"
   * ```
   */
  public abstract pathCommand(place: (point: Point) => string): string;
}

/**
 * A {@link Segment} split in two.
 *
 * @example
 * ```ts
 * import { LineSegment, Point } from "@noldova/brand";
 *
 * const halves = new LineSegment(new Point(0, 0), new Point(10, 0)).split(0.5);
 * const middle = halves.before.end; // (5, 0)
 * ```
 */
export declare class SplitSegment {
  /** The part from the segment's start to the point. */
  public readonly before: Segment;
  /** The part from the point to the segment's end. */
  public readonly after: Segment;

  /**
   * Makes a split segment.
   *
   * @param before The part from the segment's start to the point.
   * @param after The part from the point to the segment's end.
   *
   * @example
   * ```ts
   * import { LineSegment, Point, SplitSegment } from "@noldova/brand";
   *
   * const middle = new Point(5, 0);
   * const halves = new SplitSegment(new LineSegment(new Point(0, 0), middle), new LineSegment(middle, new Point(10, 0)));
   * ```
   */
  public constructor(before: Segment, after: Segment);
}

/**
 * A straight {@link Segment}, whose length and shares along it are exact.
 *
 * @example
 * ```ts
 * import { LineSegment, Point } from "@noldova/brand";
 *
 * const bar = new LineSegment(new Point(0, 0), new Point(100, 0));
 * ```
 */
export declare class LineSegment extends Segment {
  /**
   * Makes a line.
   *
   * @param start Where it starts.
   * @param end Where it ends.
   *
   * @example
   * ```ts
   * import { LineSegment, Point } from "@noldova/brand";
   *
   * const stem = new LineSegment(new Point(66, 0), new Point(66, 728));
   * ```
   */
  public constructor(start: Point, end: Point);

  /** Its exact length. */
  public get length(): number;

  /** Its direction, 1 long. */
  public get startDirection(): Point;

  /** Its direction, 1 long, the same as where it starts. */
  public get endDirection(): Point;

  /**
   * {@inheritDoc Segment.at}
   */
  public at(share: number): Point;

  /**
   * Gives its direction, the same at every share.
   *
   * @param _share From 0 to 1; a line's direction doesn't depend on it.
   * @returns The direction, 1 long.
   *
   * @example
   * ```ts
   * import { LineSegment, Point } from "@noldova/brand";
   *
   * const direction = new LineSegment(new Point(0, 0), new Point(3, 4)).directionAt(0.5); // (0.6, 0.8)
   * ```
   */
  public directionAt(_share: number): Point;

  /**
   * {@inheritDoc Segment.split}
   */
  public split(share: number): SplitSegment;

  /**
   * {@inheritDoc Segment.shareAt}
   */
  public shareAt(distance: number, fromEnd: boolean): number;

  /**
   * {@inheritDoc Segment.turnedOver}
   */
  public turnedOver(height: number): LineSegment;

  /**
   * {@inheritDoc Segment.pathCommand}
   */
  public pathCommand(place: (point: Point) => string): string;
}

/**
 * A cubic Bézier {@link Segment}, with two control points: its length is the sum of 64 equal steps of its parameter, and the
 * share at a distance along it the first of 200 equal steps that reaches the distance, or the far end when none does.
 *
 * @example
 * ```ts
 * import { CurveSegment, Point } from "@noldova/brand";
 *
 * const bowl = new CurveSegment(new Point(0, 0), new Point(0, 55), new Point(45, 100), new Point(100, 100));
 * ```
 */
export declare class CurveSegment extends Segment {
  /** The control point that sets its direction at the start. */
  public readonly control1: Point;
  /** The control point that sets its direction at the end. */
  public readonly control2: Point;

  /**
   * Makes a curve.
   *
   * @param start Where it starts.
   * @param control1 The control point that sets its direction at the start.
   * @param control2 The control point that sets its direction at the end.
   * @param end Where it ends.
   *
   * @example
   * ```ts
   * import { CurveSegment, Point } from "@noldova/brand";
   *
   * const bowl = new CurveSegment(new Point(0, 0), new Point(0, 55), new Point(45, 100), new Point(100, 100));
   * ```
   */
  public constructor(start: Point, control1: Point, control2: Point, end: Point);

  /** The sum of 64 equal steps of its parameter. */
  public get length(): number;

  /** Toward the first control point that isn't the start, or else toward the end; 1 long. */
  public get startDirection(): Point;

  /** From the last control point that isn't the end, or else from the start; 1 long. */
  public get endDirection(): Point;

  /**
   * {@inheritDoc Segment.at}
   */
  public at(share: number): Point;

  /**
   * Gives its direction at a share of its parameter: along its derivative there, or, where the derivative vanishes because a
   * control point sits on an end, its direction at the nearer end.
   *
   * @param share From 0, its start, to 1, its end.
   * @returns The direction, 1 long.
   *
   * @example
   * ```ts
   * import { CurveSegment, Point } from "@noldova/brand";
   *
   * const across = new CurveSegment(new Point(0, 0), new Point(0, 10), new Point(10, 10), new Point(10, 0)).directionAt(0.5); // (1, 0)
   * ```
   */
  public directionAt(share: number): Point;

  /**
   * {@inheritDoc Segment.split}
   */
  public split(share: number): SplitSegment;

  /**
   * {@inheritDoc Segment.shareAt}
   */
  public shareAt(distance: number, fromEnd: boolean): number;

  /**
   * {@inheritDoc Segment.turnedOver}
   */
  public turnedOver(height: number): CurveSegment;

  /**
   * {@inheritDoc Segment.pathCommand}
   */
  public pathCommand(place: (point: Point) => string): string;
}

/**
 * A glyph's outline: closed contours of segments, in font units with y growing upward from the baseline.
 *
 * @example
 * ```ts
 * import { Glyph, LineSegment, Point } from "@noldova/brand";
 *
 * const a = new Point(0, 0);
 * const b = new Point(100, 0);
 * const c = new Point(100, 100);
 * const d = new Point(0, 100);
 * const square = new Glyph([[new LineSegment(a, b), new LineSegment(b, c), new LineSegment(c, d), new LineSegment(d, a)]]);
 * const width = square.right - square.left; // 100
 * ```
 */
export declare class Glyph {
  /** The contours; each is closed, every segment starting where the one before it ends. */
  public readonly contours: readonly (readonly Segment[])[];

  /**
   * Makes a glyph.
   *
   * @param contours The closed contours.
   *
   * @example
   * ```ts
   * import { Glyph } from "@noldova/brand";
   *
   * const empty = new Glyph([]);
   * ```
   */
  public constructor(contours: readonly (readonly Segment[])[]);

  /**
   * Gives a contour's signed area, from 16 points along each segment.
   *
   * @param contour A closed contour.
   * @returns The area: positive when the contour runs counter-clockwise, negative when it runs clockwise.
   *
   * @example
   * ```ts
   * import { Glyph, LineSegment, Point } from "@noldova/brand";
   *
   * const a = new Point(0, 0);
   * const b = new Point(10, 0);
   * const c = new Point(0, 10);
   * const area = Glyph.areaOf([new LineSegment(a, b), new LineSegment(b, c), new LineSegment(c, a)]); // 50
   * ```
   */
  public static areaOf(contour: readonly Segment[]): number;

  /**
   * Tells which side of one of its contours the glyph fills, by the glyph's nonzero winding half a unit to each side of the contour's first segment
   * whose two sides differ, so a shape inside a counter, as the "R" inside "®", and a contour that overlaps another, as the cedilla of "Ç", each get their own side.
   *
   * @param contour One of the glyph's contours, as {@link Glyph.contours} holds it.
   * @returns Whether its ink is on its left; for a contour whose sides never differ, whether it runs counter-clockwise.
   *
   * @example
   * ```ts
   * import { Glyph, LineSegment, Point } from "@noldova/brand";
   *
   * const corners = [new Point(0, 0), new Point(10, 0), new Point(10, 10), new Point(0, 10)];
   * const square = new Glyph([corners.map((t, index) => new LineSegment(t, corners[(index + 1) % corners.length] ?? t))]);
   * const left = square.fillsLeftOf(square.contours[0] ?? []); // true
   * ```
   */
  public fillsLeftOf(contour: readonly Segment[]): boolean;

  /** The leftmost x of its ink, from 17 points along each segment, both ends included. */
  public get left(): number;

  /** The rightmost x of its ink, measured as {@link Glyph.left} is. */
  public get right(): number;

  /**
   * Turns the glyph upside down within a height, as the wordmarks' "A" is their "V" turned over.
   *
   * @param height The height it turns within, such as the cap height: a point at `y` goes to `height - y`.
   * @returns The turned glyph, each contour reversed so it keeps its direction of turning.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { NoldovaSansRounded } from "@noldova/brand";
   *
   * const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
   * const v = font.glyphOf("V");
   * const turned = v.turnedOver(font.capHeight);
   * ```
   */
  public turnedOver(height: number): Glyph;
}

/**
 * Rounds a glyph's corners and stroke ends, as Noldova Sans Rounded is drawn from Noldova Sans Bold.
 *
 * @remarks
 * It works in three passes over each contour, taking inner and outer from the side of it the glyph fills, {@link Glyph.fillsLeftOf}:
 * - A curve shorter than 30 units between two lines, a corner's small rounding, becomes the sharp corner where the lines meet.
 * - A line no longer than three outer radii between two outer corners, such as the flat foot of a "V", becomes one tip where its
 *   neighbours meet, when they turn by at least 100 degrees, meet outside the glyph, and the circle touching both at the line's
 *   depth is no wider than two outer radii.
 * - An inner corner that turns by more than 90 degrees, a counter's tip such as the two inside an "N", stays sharp, and each
 *   edge running into it from the corner before, when it bows by no more than 3 % of its length, as a stem's taper does, becomes one
 *   straight line in the direction of its longest line, so a stem's inner edge stays exactly vertical; when both edges do, the tip
 *   moves to where those lines cross. An edge that bows more, such as the bowl of an "R", keeps its curve.
 * - Every other corner that turns by 20 degrees or more becomes a circular arc: an outer corner of `outerRadius`, an inner one of
 *   `innerRadius`, a tip of the radius that reaches its line's depth, each made smaller when its segments are too short for it. So a
 *   stem's square end becomes a half circle. Each arc leaves and meets its segments along their own directions where they are cut,
 *   so a curve joins its arc with no kink.
 * - An inner corner's arc may cut past a short segment into the ones joined smoothly after it, up to half of that run of
 *   segments, so it still gets the full `innerRadius`; the only corner of a counter, whose run goes round the whole counter to
 *   itself, cuts up to a quarter of it, so the counter keeps its shape.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { GlyphRounder, NoldovaSansRounded } from "@noldova/brand";
 *
 * const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
 * const softer = new GlyphRounder(40, 10);
 * const rounded = softer.round(font.glyphOf("T"));
 * ```
 */
export declare class GlyphRounder {
  /** The radius of an outer corner, in the glyph's units. */
  public readonly outerRadius: number;
  /** The radius of an inner corner, in the glyph's units. */
  public readonly innerRadius: number;

  /**
   * Makes a rounder.
   *
   * @param outerRadius The radius of an outer corner, in the glyph's units.
   * @param innerRadius The radius of an inner corner, in the glyph's units.
   *
   * @example
   * ```ts
   * import { GlyphRounder, NoldovaSansRounded } from "@noldova/brand";
   *
   * const rounder = new GlyphRounder(NoldovaSansRounded.outerRadius, NoldovaSansRounded.innerRadius);
   * ```
   */
  public constructor(outerRadius: number, innerRadius: number);

  /**
   * Rounds a glyph.
   *
   * @param glyph The glyph, filled by the nonzero rule, its contours running either way.
   * @returns The rounded glyph; the given one is unchanged.
   *
   * @example
   * ```ts
   * import { Glyph, GlyphRounder, LineSegment, Point } from "@noldova/brand";
   *
   * const a = new Point(0, 0);
   * const b = new Point(400, 0);
   * const c = new Point(400, 400);
   * const d = new Point(0, 400);
   * const square = new Glyph([[new LineSegment(a, b), new LineSegment(b, c), new LineSegment(c, d), new LineSegment(d, a)]]);
   * const rounded = new GlyphRounder(75, 18).round(square); // four lines, four quarter circles
   * ```
   */
  public round(glyph: Glyph): Glyph;
}

/**
 * Noldova Sans Rounded Bold: Noldova Sans Bold, from Inter under the SIL Open Font License 1.1, with its ends and corners rounded.
 * The wordmarks are set in it.
 *
 * @remarks
 * Its source, `fonts/noldova-sans-rounded/glyphs.json` in the repository, holds Noldova Sans Bold's metrics, each character's
 * outline and advance, and its kerning; `fonts/noldova-sans-rounded/OFL.txt` is its licence. The wordmarks' "A", from
 * {@link NoldovaSansRounded.glyphOf}, is the "V" turned over, with no crossbar; the font's own "A", from
 * {@link NoldovaSansRounded.fontGlyphOf}, keeps its crossbar.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { NoldovaSansRounded } from "@noldova/brand";
 *
 * const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
 * const count = font.characters.length; // 240
 * ```
 */
export declare class NoldovaSansRounded {
  /** The radius of an outer corner, 75 units of 1000 to the em, half the stem of 150 units. */
  public static readonly outerRadius: number;
  /** The radius of an inner corner, 18 units of 1000 to the em. */
  public static readonly innerRadius: number;
  /** The path of its source from the repository's root, `"fonts/noldova-sans-rounded/glyphs.json"`; the package doesn't ship it. */
  public static readonly source: string;
  /** Its units to the em. */
  public readonly unitsPerEm: number;
  /** The height of its ascender above the baseline, in its units. */
  public readonly ascender: number;
  /** The depth of its descender, in its units, negative below the baseline. */
  public readonly descender: number;
  /** The height of its capitals, in its units. */
  public readonly capHeight: number;
  /** The height of its lowercase "x", in its units. */
  public readonly xHeight: number;
  /** Its kerning pairs, in its source's order. */
  public readonly kerning: readonly KerningPair[];

  /**
   * Reads the font's source.
   *
   * @param source The source's JSON text: an object with `unitsPerEm`, `ascender`, `descender`, `capHeight` and `xHeight`,
   * numbers; `glyphs`, which maps each character to an object with `advance`, a number, and `contours`, a list of contours;
   * and `kerning`, a list of `[left, right, value]` pairs. A contour is a list of points, the first `[x, y]`, the rest `[x, y]`
   * for a line to it or `[x1, y1, x2, y2, x, y]` for a curve with those control points; a character with no ink, such as the
   * space, has no contour.
   * @throws {@link BrandException} synchronously, when the source lacks a metric, `glyphs` or `kerning`, a kerning pair has
   * another shape, or a glyph lacks its advance or has a point of another shape.
   * @throws `SyntaxError` synchronously, when the source isn't JSON.
   *
   * @example
   * ```ts
   * import { NoldovaSansRounded } from "@noldova/brand";
   *
   * const font = new NoldovaSansRounded(JSON.stringify({
   *   unitsPerEm: 1000, ascender: 969, descender: -241, capHeight: 700, xHeight: 500, kerning: [],
   *   glyphs: { I: { advance: 150, contours: [[[0, 0], [150, 0], [150, 700], [0, 700]]] } }
   * }));
   * ```
   */
  public constructor(source: string);

  /** The characters it draws, in order of their code points. */
  public get characters(): string[];

  /**
   * Gives a wordmark letter's rounded outline: the "A" is the "V" turned over, with no crossbar.
   *
   * @param letter A character it draws, or "A" when it draws "V".
   * @returns The glyph, in its units, rounded by a {@link GlyphRounder} of {@link NoldovaSansRounded.outerRadius} and
   * {@link NoldovaSansRounded.innerRadius}.
   * @throws {@link BrandException} synchronously, when it doesn't draw the letter, naming the characters it does.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { NoldovaSansRounded } from "@noldova/brand";
   *
   * const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
   * const n = font.glyphOf("N");
   * ```
   */
  public glyphOf(letter: string): Glyph;

  /**
   * Gives a character's rounded outline and advance, as the font file draws it.
   *
   * @param character A character it draws.
   * @returns The character, its advance and its glyph, in its units, rounded as {@link NoldovaSansRounded.glyphOf} rounds them.
   * @throws {@link BrandException} synchronously, when it doesn't draw the character, naming the ones it does.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { NoldovaSansRounded } from "@noldova/brand";
   *
   * const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
   * const a = font.fontGlyphOf("a");
   * ```
   */
  public fontGlyphOf(character: string): FontGlyph;
}

/**
 * Noldova Sans Rounded Bold's font files: their names and metadata, the paths the package ships them at, the glyphs they hold, and
 * the last changes to the OpenType file a font writer makes from them.
 *
 * @remarks
 * The build's script writes the OpenType file with opentype.js from {@link NoldovaSansRoundedFiles.glyphs} and these values, passes its
 * bytes to {@link NoldovaSansRoundedFiles.finish}, writes the result and its WOFF2 with {@link Woff2Writer}, and copies the licence.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { NoldovaSansRounded, NoldovaSansRoundedFiles } from "@noldova/brand";
 *
 * const files = new NoldovaSansRoundedFiles(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));
 * const names = files.glyphs.map(t => t.name);
 * ```
 */
export declare class NoldovaSansRoundedFiles {
  /** The OS/2 selection flags of a bold font, `0x20`. */
  public static readonly boldSelection: number;
  /** The copyright notice: the Inter Project Authors' and Noldova's. */
  public static readonly copyright: string;
  /** When the font was made, in seconds since 1970, 2 December 2026; the files carry it as both their created and modified dates. */
  public static readonly created: number;
  /** The family name, `Noldova Sans Rounded`. */
  public static readonly familyName: string;
  /** The folder the package ships the font files in, `fonts`. */
  public static readonly folder: string;
  /** The licence line the font's names carry. */
  public static readonly licence: string;
  /** The path the package ships the licence at, `fonts/OFL.txt`. */
  public static readonly licenceFile: string;
  /** The licence's path in the repository, `fonts/noldova-sans-rounded/OFL.txt`. */
  public static readonly licenceSource: string;
  /** The licence's address, `https://openfontlicense.org`. */
  public static readonly licenceUrl: string;
  /** The manufacturer, `Noldova`. */
  public static readonly manufacturer: string;
  /** The path the package ships the OpenType file at, `fonts/noldova-sans-rounded-bold.otf`. */
  public static readonly otfFile: string;
  /** The style name, `Bold`. */
  public static readonly styleName: string;
  /** The version, `Version 1.000`. */
  public static readonly version: string;
  /** The weight class, 700. */
  public static readonly weight: number;
  /** The path the package ships the WOFF2 file at, `fonts/noldova-sans-rounded-bold.woff2`. */
  public static readonly woff2File: string;
  /** The font the files are made of. */
  public readonly font: NoldovaSansRounded;

  /**
   * Makes the files' plan for a font.
   *
   * @param font The font, read from its source.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { NoldovaSansRounded, NoldovaSansRoundedFiles } from "@noldova/brand";
   *
   * const files = new NoldovaSansRoundedFiles(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));
   * ```
   */
  public constructor(font: NoldovaSansRounded);

  /**
   * The glyphs the files hold, in their glyph order: `.notdef`, a box as tall as the capitals with a hollow inside, then each
   * character of the font, in code point order, rounded and named `uni` and its code point in four or more hexadecimal digits.
   *
   * @throws {@link BrandException} synchronously, when a character of the font is not one code point.
   */
  public get glyphs(): FontFileGlyph[];

  /**
   * Makes the last changes to the OpenType file a font writer made from {@link NoldovaSansRoundedFiles.glyphs}: marks `head` bold,
   * sets its modified date to its created date, so two builds write the same bytes, and adds the font's kerning as `GPOS`.
   *
   * @param written The OpenType file's bytes.
   * @returns The finished file.
   * @throws {@link BrandException} synchronously, when the bytes aren't an OpenType file with a `head` table.
   *
   * @example
   * ```ts
   * import { readFile, writeFile } from "node:fs/promises";
   *
   * import { NoldovaSansRounded, NoldovaSansRoundedFiles } from "@noldova/brand";
   *
   * const files = new NoldovaSansRoundedFiles(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));
   * await writeFile("font.otf", files.finish(await readFile("written.otf")).toBytes());
   * ```
   */
  public finish(written: Uint8Array): SfntFile;
}

/**
 * A character of {@link NoldovaSansRounded}: its advance and rounded glyph.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { NoldovaSansRounded } from "@noldova/brand";
 *
 * const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
 * const advance = font.fontGlyphOf("a").advance;
 * ```
 */
export declare class FontGlyph {
  /** The character. */
  public readonly character: string;
  /** How far the pen moves after it, in the font's units. */
  public readonly advance: number;
  /** Its outline, in the font's units; a character with no ink has no contour. */
  public readonly glyph: Glyph;

  /**
   * Makes a character's glyph.
   *
   * @param character The character.
   * @param advance How far the pen moves after it, in the font's units.
   * @param glyph Its outline.
   *
   * @example
   * ```ts
   * import { FontGlyph, Glyph } from "@noldova/brand";
   *
   * const space = new FontGlyph(" ", 248, new Glyph([]));
   * ```
   */
  public constructor(character: string, advance: number, glyph: Glyph);
}

/**
 * A glyph as a font file holds it: its name, the characters it draws, its advance and its outline.
 *
 * @example
 * ```ts
 * import { FontFileGlyph, Glyph } from "@noldova/brand";
 *
 * const space = new FontFileGlyph("uni0020", [0x20], 248, new Glyph([]));
 * ```
 */
export declare class FontFileGlyph {
  /** Its PostScript name, such as `uni0041`, or `.notdef`. */
  public readonly name: string;
  /** The code points of the characters it draws; none for `.notdef`. */
  public readonly codePoints: readonly number[];
  /** How far the pen moves after it, in the font's units. */
  public readonly advance: number;
  /** Its outline, in the font's units. */
  public readonly glyph: Glyph;

  /**
   * Makes a font file's glyph.
   *
   * @param name Its PostScript name.
   * @param codePoints The code points of the characters it draws.
   * @param advance How far the pen moves after it, in the font's units.
   * @param glyph Its outline.
   *
   * @example
   * ```ts
   * import { FontFileGlyph, Glyph } from "@noldova/brand";
   *
   * const notdef = new FontFileGlyph(".notdef", [], 600, new Glyph([]));
   * ```
   */
  public constructor(name: string, codePoints: readonly number[], advance: number, glyph: Glyph);
}

/**
 * A kerning pair: how much closer, or further apart, two characters sit when one follows the other.
 *
 * @example
 * ```ts
 * import { KerningPair } from "@noldova/brand";
 *
 * const to = new KerningPair("T", "o", -61);
 * ```
 */
export declare class KerningPair {
  /** The first character. */
  public readonly left: string;
  /** The character after it. */
  public readonly right: string;
  /** The change to the first character's advance, in the font's units, negative to bring them closer. */
  public readonly value: number;

  /**
   * Makes a kerning pair.
   *
   * @param left The first character.
   * @param right The character after it.
   * @param value The change to the first character's advance, in the font's units.
   *
   * @example
   * ```ts
   * import { KerningPair } from "@noldova/brand";
   *
   * const to = new KerningPair("T", "o", -61);
   * ```
   */
  public constructor(left: string, right: string, value: number);
}

/**
 * One table of an OpenType font file.
 *
 * @example
 * ```ts
 * import { SfntTable } from "@noldova/brand";
 *
 * const table = new SfntTable("GPOS", new Uint8Array(10));
 * ```
 */
export declare class SfntTable {
  /** Its four-character tag, such as `"head"` or `"CFF "`. */
  public readonly tag: string;
  /** Its bytes, without padding. */
  public readonly data: Uint8Array;

  /**
   * Makes a table.
   *
   * @param tag Its four-character tag.
   * @param data Its bytes.
   *
   * @example
   * ```ts
   * import { SfntTable } from "@noldova/brand";
   *
   * const table = new SfntTable("GPOS", new Uint8Array(10));
   * ```
   */
  public constructor(tag: string, data: Uint8Array);
}

/**
 * An OpenType font file's tables, which it writes back with its table directory and checksums.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { SfntFile } from "@noldova/brand";
 *
 * const font = SfntFile.read(await readFile("font.otf"));
 * const bold = font.patched("head", 44, [0, 1]).toBytes();
 * ```
 */
export declare class SfntFile {
  /** The file's version: `0x4f54544f`, "OTTO", for CFF outlines, or `0x00010000` for TrueType ones. */
  public readonly version: number;
  /** Its tables, sorted by tag. */
  public readonly tables: readonly SfntTable[];

  /**
   * Makes a font file of these tables.
   *
   * @param version The file's version.
   * @param tables Its tables, in any order.
   *
   * @example
   * ```ts
   * import { SfntFile, SfntTable } from "@noldova/brand";
   *
   * const font = new SfntFile(0x4f54544f, [new SfntTable("GPOS", new Uint8Array(10))]);
   * ```
   */
  public constructor(version: number, tables: readonly SfntTable[]);

  /**
   * Reads a font file's tables.
   *
   * @param bytes The file.
   * @returns The font file.
   * @throws {@link BrandException} synchronously, when its header, table directory or a table runs past its end.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { SfntFile } from "@noldova/brand";
   *
   * const tags = SfntFile.read(await readFile("font.otf")).tables.map(t => t.tag);
   * ```
   */
  public static read(bytes: Uint8Array): SfntFile;

  /**
   * Sums bytes as OpenType checksums them: big-endian 32-bit words, the last one padded with zeros, modulo 2³².
   *
   * @param data The bytes.
   * @returns The checksum.
   *
   * @example
   * ```ts
   * import { SfntFile } from "@noldova/brand";
   *
   * const sum = SfntFile.checksumOf(new Uint8Array([0, 0, 0, 1, 2])); // 0x02000001
   * ```
   */
  public static checksumOf(data: Uint8Array): number;

  /**
   * Gives a table.
   *
   * @param tag The table's tag.
   * @returns The table.
   * @throws {@link BrandException} synchronously, when the file has no such table.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { SfntFile } from "@noldova/brand";
   *
   * const head = SfntFile.read(await readFile("font.otf")).tableOf("head");
   * ```
   */
  public tableOf(tag: string): SfntTable;

  /**
   * Adds a table, or replaces the one of its tag.
   *
   * @param table The table.
   * @returns A new font file with it.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { SfntFile, SfntTable } from "@noldova/brand";
   *
   * const font = SfntFile.read(await readFile("font.otf")).withTable(new SfntTable("GPOS", new Uint8Array(10)));
   * ```
   */
  public withTable(table: SfntTable): SfntFile;

  /**
   * Writes bytes into a table, for a field a font library doesn't write, such as `head.macStyle`.
   *
   * @param tag The table's tag.
   * @param offset Where the bytes start, from the table's start.
   * @param bytes The bytes.
   * @returns A new font file with the table changed.
   * @throws {@link BrandException} synchronously, when the file has no such table or the bytes run past its end.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { SfntFile } from "@noldova/brand";
   *
   * const bold = SfntFile.read(await readFile("font.otf")).patched("head", 44, [0, 1]);
   * ```
   */
  public patched(tag: string, offset: number, bytes: readonly number[]): SfntFile;

  /**
   * Writes the file: its header, its table directory sorted by tag with each table's checksum, its tables each padded to four
   * bytes, and `head.checkSumAdjustment` set so the whole file sums to `0xB1B0AFBA`.
   *
   * @returns The file's bytes.
   *
   * @example
   * ```ts
   * import { readFile, writeFile } from "node:fs/promises";
   *
   * import { SfntFile } from "@noldova/brand";
   *
   * await writeFile("font.otf", SfntFile.read(await readFile("font.otf")).toBytes());
   * ```
   */
  public toBytes(): Uint8Array;
}

/**
 * Writes a font's kerning as an OpenType GPOS table: one `kern` feature for the default and Latin scripts, whose lookup holds
 * pair adjustments of the first glyph's advance through extension subtables, so no 16-bit offset overflows however many pairs
 * there are.
 *
 * @example
 * ```ts
 * import { GposWriter, KerningPair } from "@noldova/brand";
 *
 * const gpos = new GposWriter().write([new KerningPair("T", "o", -61)], new Map([["T", 1], ["o", 2]]));
 * ```
 */
export declare class GposWriter {
  /** The largest a pair adjustment subtable grows before the next one starts, 60000 bytes. */
  public static readonly subtableBudget: number;

  /**
   * Writes the table.
   *
   * @param kerning The kerning pairs.
   * @param glyphIds Each character's glyph id in the font file.
   * @returns The GPOS table.
   * @throws {@link BrandException} synchronously, when there is no pair, a pair names a character with no glyph id, a value
   * doesn't fit 16 bits, or one glyph kerns against more glyphs than one subtable holds.
   *
   * @example
   * ```ts
   * import { GposWriter, KerningPair } from "@noldova/brand";
   *
   * const gpos = new GposWriter().write([new KerningPair("T", "o", -61)], new Map([["T", 1], ["o", 2]]));
   * ```
   */
  public write(kerning: readonly KerningPair[], glyphIds: ReadonlyMap<string, number>): SfntTable;
}

/**
 * Writes a font file as WOFF2: its tables unchanged, compressed as one Brotli stream by the compressor it is given. Every table's
 * transform is the null one, which is version 3 for `glyf` and `loca` and version 0 for the rest, so a TrueType font keeps its outlines as they are.
 *
 * @example
 * ```ts
 * import { readFile, writeFile } from "node:fs/promises";
 * import { brotliCompressSync, constants } from "node:zlib";
 *
 * import { SfntFile, Woff2Writer } from "@noldova/brand";
 *
 * const writer = new Woff2Writer(t => brotliCompressSync(t, { params: { [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_FONT } }));
 * await writeFile("font.woff2", writer.write(SfntFile.read(await readFile("font.otf"))));
 * ```
 */
export declare class Woff2Writer {
  /**
   * Makes a writer.
   *
   * @param compress Compresses bytes with Brotli.
   *
   * @example
   * ```ts
   * import { brotliCompressSync } from "node:zlib";
   *
   * import { Woff2Writer } from "@noldova/brand";
   *
   * const writer = new Woff2Writer(t => brotliCompressSync(t));
   * ```
   */
  public constructor(compress: (data: Uint8Array) => Uint8Array);

  /**
   * Writes the font file as WOFF2.
   *
   * @param font The font file.
   * @returns The WOFF2 file's bytes, padded to four bytes.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   * import { brotliCompressSync } from "node:zlib";
   *
   * import { SfntFile, Woff2Writer } from "@noldova/brand";
   *
   * const woff2 = new Woff2Writer(t => brotliCompressSync(t)).write(SfntFile.read(await readFile("font.otf")));
   * ```
   */
  public write(font: SfntFile): Uint8Array;
}

/**
 * How a wordmark sets its letters.
 *
 * @example
 * ```ts
 * import { Logo, Wordmarks } from "@noldova/brand";
 *
 * const layout = Wordmarks.layoutOf(Logo.TeamRunWordmark);
 * const word = layout.letters.map(t => t.letter).join(""); // "TEAMRUN"
 * ```
 */
export declare class WordmarkLayout {
  /** Each letter, with the gap before its ink. */
  public readonly letters: readonly WordmarkLetter[];
  /** The top of its view box. */
  public readonly top: number;
  /** The height of its view box. */
  public readonly height: number;
  /** The y of its baseline, growing downward as in SVG. */
  public readonly baseline: number;

  /**
   * Makes a layout.
   *
   * @param letters Each letter with the gap before its ink.
   * @param top The top of the view box.
   * @param height The height of the view box.
   * @param baseline The y of the baseline.
   *
   * @example
   * ```ts
   * import { WordmarkLayout, WordmarkLetter } from "@noldova/brand";
   *
   * const layout = new WordmarkLayout([new WordmarkLetter("N", 0), new WordmarkLetter("O", 33.463)], 0, 197.396, 194.141);
   * ```
   */
  public constructor(letters: readonly WordmarkLetter[], top: number, height: number, baseline: number);
}

/**
 * A letter of a {@link WordmarkLayout}.
 *
 * @example
 * ```ts
 * import { Logo, Wordmarks } from "@noldova/brand";
 *
 * const first = Wordmarks.layoutOf(Logo.NoldovaWordmark).letters[0]?.letter; // "N"
 * ```
 */
export declare class WordmarkLetter {
  /** The letter, one of {@link NoldovaSansRounded.characters}. */
  public readonly letter: string;
  /** The gap from the ink of the letter before it to its own ink, in the wordmark's units; the first letter's is 0. */
  public readonly gap: number;

  /**
   * Makes a letter.
   *
   * @param letter The letter.
   * @param gap The gap from the ink of the letter before it to its own ink, in the wordmark's units, negative when they overlap.
   *
   * @example
   * ```ts
   * import { WordmarkLetter } from "@noldova/brand";
   *
   * const a = new WordmarkLetter("A", -2.636);
   * ```
   */
  public constructor(letter: string, gap: number);
}

/**
 * Each wordmark's layout, at the cap height, baseline and letter gaps of the wordmarks before Noldova Sans Rounded.
 *
 * @example
 * ```ts
 * import { Logo, Wordmarks } from "@noldova/brand";
 *
 * const baseline = Wordmarks.layoutOf(Logo.CommitlineWordmark).baseline; // 252.344
 * ```
 */
export declare class Wordmarks {
  /** The height of a wordmark's capitals, 190.844 in its units. */
  public static readonly capHeight: number;

  /**
   * Gives a wordmark's layout.
   *
   * @param logo The wordmark.
   * @returns Its letters, gaps, view box and baseline.
   *
   * @example
   * ```ts
   * import { Logo, Wordmarks } from "@noldova/brand";
   *
   * const layout = Wordmarks.layoutOf(Logo.NoldovaWordmark);
   * ```
   */
  public static layoutOf(logo: Logo): WordmarkLayout;
}

/**
 * Sets each wordmark's source, and Noldova's icon's, in Noldova Sans Rounded.
 *
 * @remarks
 * The repository's `npm run wordmarks` writes each source in `logos/` and `icons/noldova.svg` with it, and the tests check that
 * each source is what it sets; an app never needs it.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { Logo, NoldovaSansRounded, WordmarkSetter } from "@noldova/brand";
 *
 * const setter = new WordmarkSetter(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));
 * const source = setter.build(Logo.CommanderWordmark);
 * ```
 */
export declare class WordmarkSetter {
  /**
   * Makes a setter.
   *
   * @param font The typeface to set in.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { NoldovaSansRounded, WordmarkSetter } from "@noldova/brand";
   *
   * const setter = new WordmarkSetter(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));
   * ```
   */
  public constructor(font: NoldovaSansRounded);

  /**
   * Sets a wordmark.
   *
   * @param logo The wordmark.
   * @returns Its source's SVG text, ending in a newline: one `currentColor` path of every letter, each scaled to
   * {@link Wordmarks.capHeight}, standing on the layout's baseline and placed its gap after the ink before it, with coordinates
   * of at most three decimals; the view box starts at 0 and ends at the last letter's ink.
   * @throws {@link BrandException} synchronously, when the font doesn't draw one of its letters.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { Logo, NoldovaSansRounded, WordmarkSetter } from "@noldova/brand";
   *
   * const setter = new WordmarkSetter(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));
   * const noldova = setter.build(Logo.NoldovaWordmark);
   * ```
   */
  public build(logo: Logo): string;

  /**
   * Sets Noldova's icon.
   *
   * @returns The source of {@link NoldovaIcon.file}, ending in a newline: the 512 by 512 `<svg>` labelled "Noldova", the white
   * tile, its edge at 512 px, and the font's "N" in {@link NoldovaIcon.glyphColour}, scaled from the font's cap height to
   * {@link NoldovaIcon.glyphHeight} and centred on the tile, with coordinates of at most three decimals.
   * @throws {@link BrandException} synchronously, when the font doesn't draw an "N".
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { NoldovaSansRounded, WordmarkSetter } from "@noldova/brand";
   *
   * const setter = new WordmarkSetter(new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8")));
   * const icon = setter.buildNoldovaIcon();
   * ```
   */
  public buildNoldovaIcon(): string;
}

/**
 * The format of a file rendered from an icon.
 *
 * @example
 * ```ts
 * import { BrandAssets, RasterFormat } from "@noldova/brand";
 *
 * const icos = new BrandAssets().sources().flatMap(t => t.rasterFiles.filter(f => f.format === RasterFormat.Ico));
 * ```
 */
export declare enum RasterFormat {
  /** One PNG image. */
  Png = "png",
  /** A Windows icon: PNG images from 16 to 256 pixels. */
  Ico = "ico",
  /** A macOS icon: PNG images from 16 to 1024 pixels. */
  Icns = "icns"
}

/**
 * One PNG image rendered from an SVG at a size.
 */
export declare class RenderedImage {
  /**
   * The image's PNG data.
   */
  public readonly png: Uint8Array;

  /**
   * The image's width and height, in pixels.
   */
  public readonly size: number;

  /**
   * Makes a rendered image from its size and PNG data.
   *
   * @param size The image's width and height, in pixels.
   * @param png The image's PNG data.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { RenderedImage } from "@noldova/brand";
   *
   * const image = new RenderedImage(16, new Uint8Array(await readFile("teamrun-16.png")));
   * ```
   */
  public constructor(size: number, png: Uint8Array);
}

/**
 * A rendered image's pixels, which the build reads to check each tray file.
 */
export declare class ImagePixels {
  /**
   * The pixels' red, green, blue and alpha bytes, row by row, not premultiplied.
   */
  public readonly data: Uint8Array;

  /**
   * The image's height, in pixels.
   */
  public readonly height: number;

  /**
   * The image's width, in pixels.
   */
  public readonly width: number;

  /**
   * Holds a rendered image's pixels.
   *
   * @param width The image's width, in pixels.
   * @param height The image's height, in pixels.
   * @param data Four bytes for each pixel: red, green, blue and alpha.
   *
   * @example
   * ```ts
   * import { ImagePixels } from "@noldova/brand";
   *
   * const pixels = new ImagePixels(1, 1, new Uint8Array([0, 0, 0, 255]));
   * ```
   */
  public constructor(width: number, height: number, data: Uint8Array);

  /**
   * Finds the first visible pixel of another colour.
   *
   * @param colour The colour every visible pixel should have, such as `"#000000"`.
   * @returns The first visible pixel's colour that differs, such as `"#ff0000"`, or `null` when every visible pixel has the colour.
   *
   * @example
   * ```ts
   * import { ImagePixels } from "@noldova/brand";
   *
   * const stray = new ImagePixels(1, 1, new Uint8Array([255, 0, 0, 255])).strayColourOf("#000000"); // "#ff0000"
   * ```
   */
  public strayColourOf(colour: string): string | null;
}

/**
 * One image of a rendered file: its size, the SVG it is rendered from at that size, and the one colour it is drawn in, if it has one.
 */
export declare class RasterImage {
  /**
   * The one colour every visible pixel of the rendered image has, such as `"#000000"` for a macOS template image, or `null` for an image of any colours.
   */
  public readonly colour: string | null;

  /**
   * The path of the source the image is drawn from when it isn't its file's own, such as `"icons/browser-small.svg"`, or `null` for the file's own.
   */
  public readonly path: string | null;

  /**
   * The size the image is rendered at, in pixels.
   */
  public readonly size: number;

  /**
   * Makes an image from its size and the function that builds its SVG.
   *
   * @param size The size the image is rendered at, in pixels.
   * @param builder Builds the SVG to render from the source's text, throwing {@link BrandException} when the source breaks a rule.
   * @param colour The one colour the rendered image is drawn in, with alpha, or `null`, the default, for any colours.
   * @param path The path of another source the image is drawn from, or `null`, the default, for its file's own.
   *
   * @example
   * ```ts
   * import { IconBuilder, RasterImage } from "@noldova/brand";
   *
   * const image = new RasterImage(32, (source: string) => new IconBuilder().buildNoldova(source, 32));
   * ```
   */
  public constructor(size: number, builder: (source: string) => string, colour?: string | null, path?: string | null);

  /**
   * Builds the SVG to render.
   *
   * @param source The SVG text of the source at {@link RasterImage.path}, or of the file's own.
   * @returns The SVG to render at {@link RasterImage.size} pixels.
   * @throws {@link BrandException} synchronously, when the builder refuses the source.
   *
   * @example
   * ```ts
   * import { RasterImage } from "@noldova/brand";
   *
   * const svg = new RasterImage(16, (source: string) => source).build("<svg/>");
   * ```
   */
  public build(source: string): string;
}

/**
 * One PNG, ICO or ICNS file the package ships, rendered from an icon's source; each format is a class of its own.
 */
export declare abstract class RasterFile {
  /**
   * The file's format.
   */
  public abstract readonly format: RasterFormat;

  /**
   * The images the file holds, in the order it holds them.
   */
  public readonly images: readonly RasterImage[];

  /**
   * The file's path inside this package, such as `"icons/teamrun.ico"`.
   */
  public readonly path: string;

  /**
   * Makes a rendered file from its path and images.
   *
   * @param path The file's path inside this package.
   * @param images The images the file holds; a PNG holds one.
   *
   * @example
   * ```ts
   * import { PngFile, RasterImage } from "@noldova/brand";
   *
   * const file = new PngFile("icons/a-16.png", [new RasterImage(16, (source: string) => source)]);
   * ```
   */
  public constructor(path: string, images: readonly RasterImage[]);

  /**
   * Writes the file from its rendered images.
   *
   * @param rendered The images rendered from {@link RasterFile.images}, in the same order and sizes.
   * @returns The file's bytes.
   * @throws {@link BrandException} synchronously, when the rendered sizes differ from the images', a PNG is given other than one image,
   * or a container can't hold a size.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { PngFile, RasterImage, RenderedImage } from "@noldova/brand";
   *
   * const file = new PngFile("icons/a-16.png", [new RasterImage(16, (source: string) => source)]);
   * const bytes = file.write([new RenderedImage(16, new Uint8Array(await readFile("a-16.png")))]);
   * ```
   */
  public write(rendered: readonly RenderedImage[]): Uint8Array;

  /**
   * Checks one rendered image of the file: its size, and, when the image names one colour, that every visible pixel has it.
   *
   * @param image The image of {@link RasterFile.images} that was rendered.
   * @param pixels The rendered image's pixels.
   * @throws {@link BrandException} synchronously, when the pixels are of another size, or a visible pixel is of another colour than the image's.
   *
   * @example
   * ```ts
   * import { ImagePixels, PngFile, RasterImage } from "@noldova/brand";
   *
   * const image = new RasterImage(1, (source: string) => source, "#000000");
   * new PngFile("icons/aTemplate.png", [image]).check(image, new ImagePixels(1, 1, new Uint8Array([0, 0, 0, 128])));
   * ```
   */
  public check(image: RasterImage, pixels: ImagePixels): void;

  /**
   * Puts the rendered images, already checked against {@link RasterFile.images}, in the file's format.
   *
   * @param rendered The rendered images, in the order and sizes of {@link RasterFile.images}.
   * @returns The file's bytes.
   * @throws {@link BrandException} synchronously, when the format can't hold the images.
   *
   * @example
   * ```ts
   * import { RasterFile, RasterFormat, RenderedImage } from "@noldova/brand";
   *
   * class FirstImageFile extends RasterFile {
   *   public readonly format: RasterFormat = RasterFormat.Png;
   *
   *   protected contain(rendered: readonly RenderedImage[]): Uint8Array {
   *     return rendered.reduce((_bytes, t) => t.png, new Uint8Array());
   *   }
   * }
   * ```
   */
  protected abstract contain(rendered: readonly RenderedImage[]): Uint8Array;
}

/**
 * A PNG file: one image.
 */
export declare class PngFile extends RasterFile {
  /**
   * {@inheritDoc RasterFile.format}
   */
  public readonly format: RasterFormat;

  /**
   * {@inheritDoc RasterFile.contain}
   */
  protected contain(rendered: readonly RenderedImage[]): Uint8Array;
}

/**
 * A Windows icon file, written by {@link IconContainers.ico}.
 */
export declare class IcoFile extends RasterFile {
  /**
   * {@inheritDoc RasterFile.format}
   */
  public readonly format: RasterFormat;

  /**
   * {@inheritDoc RasterFile.contain}
   */
  protected contain(rendered: readonly RenderedImage[]): Uint8Array;
}

/**
 * A macOS icon file, written by {@link IconContainers.icns}.
 */
export declare class IcnsFile extends RasterFile {
  /**
   * {@inheritDoc RasterFile.format}
   */
  public readonly format: RasterFormat;

  /**
   * {@inheritDoc RasterFile.contain}
   */
  protected contain(rendered: readonly RenderedImage[]): Uint8Array;
}

/**
 * The states an app's tray shows, named as Desktop names its tray files, `tray-<state>`.
 */
export declare enum TrayState {
  /**
   * Nothing to show: the glyph alone.
   */
  Idle = "idle",

  /**
   * Something unread: a dot at the top right.
   */
  Unread = "unread",

  /**
   * Work running: a ring at the bottom right.
   */
  Running = "running",

  /**
   * Both: the dot and the ring.
   */
  Both = "both"
}

/**
 * How a tray icon is drawn: a macOS template image, or the app's tile for Windows and Linux.
 */
export declare enum TrayStyle {
  /**
   * A macOS template image: the glyph without its tile, and its marks, in black alone with alpha, which macOS colours for the menu bar:
   * the files `tray-<state>Template.png` and `Template@2x.png`.
   */
  Template = "template",

  /**
   * The app's whole icon, its glyph on its tile, with white marks on the tile, for a Windows taskbar or a Linux panel of either theme:
   * the files `tray-<state>.ico`, `.png` and `@2x.png`.
   */
  Tile = "tile"
}

/**
 * Builds an app's tray icon for a state. A macOS template image is the icon's glyph without its tile, in the tile's glyph area, its strokes a
 * quarter wider, with black marks, all in black; a glyph of filled outlines keeps their width, and a glyph wider than the image is shrunk to
 * fit it. For Windows and Linux it is the whole icon, with white marks inside the tile's corners. The glyph is cut away 1 pixel at 16 pixels
 * around each mark.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { App, TrayBuilder, TrayState, TrayStyle } from "@noldova/brand";
 *
 * const svg = new TrayBuilder().build(App.Commitline, await readFile("icons/commitline.svg", "utf8"), TrayState.Unread, TrayStyle.Template);
 * ```
 */
export declare class TrayBuilder {
  /**
   * Builds the tray glyph's SVG.
   *
   * @param app The app the source draws.
   * @param source The app's icon source, which {@link IconBuilder.build} checks.
   * @param state The state whose marks the glyph shows.
   * @param style A macOS template image, in black alone, or the app's tile for Windows and Linux.
   * @returns The SVG: for a template, a 320 by 320 view box of the icon's 512; for the tile, the icon's own 512 by 512.
   * @throws {@link BrandException} synchronously, when the source breaks an icon's rules, or, for a template, when {@link GlyphBounds.measure} can't
   * measure its glyph.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { App, TrayBuilder, TrayState, TrayStyle } from "@noldova/brand";
   *
   * const svg = new TrayBuilder().build(App.TeamRun, await readFile("icons/teamrun.svg", "utf8"), TrayState.Idle, TrayStyle.Tile);
   * ```
   */
  public build(app: App, source: string, state: TrayState, style: TrayStyle): string;
}

/**
 * The extent of an icon's glyph, its shapes and the strokes around them, in the icon's 512 by 512 units.
 *
 * @remarks
 * It measures `<circle>`, `<ellipse>`, `<rect>` with its rounded corners, and `<path>` of M, L, H, V, C and Z, a curve by where it turns, each
 * moved by `translate` and turned by `rotate` about the origin, an ellipse moved alone, and widened by half its stroke. A stroke must have round caps and
 * joins, which reach half its width past a shape on every side.
 *
 * @example
 * ```ts
 * import { GlyphBounds } from "@noldova/brand";
 *
 * const box = GlyphBounds.measure("<circle cx=\"256\" cy=\"256\" r=\"100\" fill=\"#ffffff\"/>", "The Sample icon").viewBox; // "156 156 200 200"
 * ```
 */
export declare class GlyphBounds {
  /**
   * The largest y the glyph reaches, its lowest point on the page.
   */
  public readonly bottom: number;

  /**
   * The smallest x the glyph reaches.
   */
  public readonly left: number;

  /**
   * The largest x the glyph reaches.
   */
  public readonly right: number;

  /**
   * The smallest y the glyph reaches.
   */
  public readonly top: number;

  /**
   * The SVG view box around the glyph: its left and top rounded down and its right and bottom rounded up to whole units.
   *
   * @returns The box as `"<left> <top> <width> <height>"`, such as `"172 140 192 232"` for Commitline's glyph.
   */
  public get viewBox(): string;

  /**
   * Measures a glyph's shapes.
   *
   * @param glyph The glyph's SVG markup, the icon without its `<svg>` element and tile.
   * @param subject The icon a failure names, such as `"The Commitline icon"`.
   * @returns The glyph's extent.
   * @throws {@link BrandException} synchronously, naming what it can't measure: another shape, path command or transform, a transformed group, a stroke
   * without round caps and joins, an attribute that isn't a number or isn't written as name="value", a closing tag that closes nothing, or no shape at all.
   *
   * @example
   * ```ts
   * import { GlyphBounds } from "@noldova/brand";
   *
   * const right = GlyphBounds.measure("<path d=\"M0 0H100\" fill=\"none\"/>", "The Sample icon").right; // 100
   * ```
   */
  public static measure(glyph: string, subject: string): GlyphBounds;
}

/**
 * Builds an app's glyph alone, without its tile, for a site's header or another place that shows the glyph on a page's own background. It is the icon's
 * own shapes, which {@link IconBuilder.build} checks, in the ink a logo takes on that background, in a view box that ends at the edges of its strokes.
 *
 * @example
 * ```ts
 * import { readFile } from "node:fs/promises";
 *
 * import { App, Background, GlyphBuilder } from "@noldova/brand";
 *
 * const svg = new GlyphBuilder().build(App.Commitline, Background.Light, await readFile("icons/commitline.svg", "utf8"));
 * ```
 */
export declare class GlyphBuilder {
  /**
   * Builds the glyph's SVG.
   *
   * @param app The app the source draws.
   * @param background The background the glyph is shown on, which gives its ink: `#3b3b3b` on a light one and `#ffffff` on a dark one.
   * @param source The app's icon source.
   * @returns The SVG, its view box around the glyph in the icon's units, such as `"172 140 192 232"` for Commitline.
   * @throws {@link BrandException} synchronously, when the source breaks an icon's rules or {@link GlyphBounds.measure} can't measure its glyph.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { App, Background, GlyphBuilder } from "@noldova/brand";
   *
   * const svg = new GlyphBuilder().build(App.TeamRun, Background.Dark, await readFile("icons/teamrun.svg", "utf8"));
   * ```
   */
  public build(app: App, background: Background, source: string): string;
}

/**
 * Writes the ICO and ICNS containers of rendered PNG images, with no package.
 */
export declare class IconContainers {
  /**
   * Writes a Windows icon: a header, an entry for each image and each image's PNG data, as Windows reads from Vista on.
   *
   * @param images The images, each from 1 to 256 pixels.
   * @returns The ICO file's bytes.
   * @throws {@link BrandException} synchronously, when an image's size isn't a whole number from 1 to 256.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { IconContainers, RenderedImage } from "@noldova/brand";
   *
   * const ico = new IconContainers().ico([new RenderedImage(16, new Uint8Array(await readFile("a-16.png")))]);
   * ```
   */
  public ico(images: readonly RenderedImage[]): Uint8Array;

  /**
   * Writes a macOS icon: a header and a chunk for each type an image fills, such as `ic07` for 128 pixels, and `icp5` and `ic11` for 32.
   *
   * @param images The images, each of 16, 32, 64, 128, 256, 512 or 1024 pixels.
   * @returns The ICNS file's bytes.
   * @throws {@link BrandException} synchronously, when an image is of another size.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { IconContainers, RenderedImage } from "@noldova/brand";
   *
   * const icns = new IconContainers().icns([new RenderedImage(512, new Uint8Array(await readFile("a-512.png")))]);
   * ```
   */
  public icns(images: readonly RenderedImage[]): Uint8Array;
}

/**
 * Sets an icon on Apple's macOS app icon grid: its tile 824 of 1024 units wide, inset by 100, over a soft shadow.
 */
export declare class DockIcon {
  /**
   * The width of the grid's canvas, `1024`.
   */
  public static readonly canvas: number;

  /**
   * The tile's inset from each edge of the canvas, `100`.
   */
  public static readonly inset: number;

  /**
   * The tile's width on the canvas, `824`.
   */
  public static readonly tile: number;

  /**
   * Builds the dock icon's SVG from a built icon.
   *
   * @param icon A built icon, from {@link IconBuilder.build} or {@link IconBuilder.buildNoldova}.
   * @returns An SVG of a 1024-unit canvas holding the icon's tile and glyph at the grid's place, over the shadow.
   *
   * @example
   * ```ts
   * import { readFile } from "node:fs/promises";
   *
   * import { App, DockIcon, IconBuilder } from "@noldova/brand";
   *
   * const source = await readFile("icons/teamrun.svg", "utf8");
   * const dock = new DockIcon().build(new IconBuilder().build(App.TeamRun, source));
   * ```
   */
  public build(icon: string): string;

  /**
   * Gives the tile's width inside a dock icon of a size.
   *
   * @param size The dock icon's size, in pixels.
   * @returns The tile's width, in whole pixels, such as `412` for `512`.
   *
   * @example
   * ```ts
   * import { DockIcon } from "@noldova/brand";
   *
   * const tile = new DockIcon().tileAt(512); // 412
   * ```
   */
  public tileAt(size: number): number;
}
