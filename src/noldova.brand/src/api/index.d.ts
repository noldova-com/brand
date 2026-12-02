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
  Platform = "platform"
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
   * @returns The app's group, such as {@link AppGroup.DeveloperTools} for {@link App.Terminal} and {@link AppGroup.Platform} for {@link App.Browser}.
   *
   * @example
   * ```ts
   * import { App, AppGroup, AppIcons } from "@noldova/brand";
   *
   * const isPlatform = AppIcons.groupOf(App.Browser) === AppGroup.Platform; // true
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
 * Noldova's own icon: the "N" of its wordmark on a white tile with a light grey edge; it belongs to no group.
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
   * The name the icon's source carries as its label, `"Noldova"`.
   */
  public static readonly label: string;

  /**
   * The sizes, in pixels, the package ships a file of its own for, `[16, 32, 64, 256]`, each with its edge exactly 1 device pixel wide.
   */
  public static readonly sizes: readonly number[];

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
  CommitlineWordmark = "commitline-wordmark"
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
   * Gives every source, each app's icon, Noldova's icon and each logo, with the files built from it: one per app icon, Noldova's icon
   * at 512 px and at each of {@link NoldovaIcon.sizes}, and each logo on each {@link Background}.
   *
   * @returns The sources, in the order of {@link App}, then Noldova's icon, then the order of {@link Logo}.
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
 * One image of a rendered file: its size, and the SVG it is rendered from at that size.
 */
export declare class RasterImage {
  /**
   * The size the image is rendered at, in pixels.
   */
  public readonly size: number;

  /**
   * Makes an image from its size and the function that builds its SVG.
   *
   * @param size The size the image is rendered at, in pixels.
   * @param builder Builds the SVG to render from the source's text, throwing {@link BrandException} when the source breaks a rule.
   *
   * @example
   * ```ts
   * import { IconBuilder, RasterImage } from "@noldova/brand";
   *
   * const image = new RasterImage(32, (source: string) => new IconBuilder().buildNoldova(source, 32));
   * ```
   */
  public constructor(size: number, builder: (source: string) => string);

  /**
   * Builds the SVG to render.
   *
   * @param source The source's SVG text.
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
