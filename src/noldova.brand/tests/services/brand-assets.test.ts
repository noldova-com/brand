/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import "@noldova/context.core";
import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { App, AppIcons, BrandAssets, BrandException, DockIcon, IconBuilder, NoldovaIcon, NoldovaSansRounded, RasterFormat, type RasterFile, type RasterImage, SfntFile, TrayBuilder, TrayState, TrayStyle } from "@noldova/brand";

import { PngPixels } from "../fixtures/png-pixels.js";

@TestClass
export class BrandAssetsTests {
  private static readonly CLEAR_ALPHA: number = 8;

  @TestMethod
  public namesTheIconsAndTheLogosFolders(): void {
    Assert.areEqual(JSON.stringify(["icons", "logos"]), JSON.stringify(new BrandAssets().folders()));
  }

  @TestMethod
  public listsEachSourceWithTheFilesItBuilds(): void {
    const listed = new BrandAssets().sources().map(t => `${t.folder} ${t.path}: ${t.builtFiles.map(f => f.path).join(" ")}`);

    Assert.areEqual(
      JSON.stringify([
        "icons icons/teamrun.svg: icons/teamrun.svg icons/teamrun-glyph-on-dark.svg icons/teamrun-glyph-on-light.svg",
        "icons icons/commitline.svg: icons/commitline.svg icons/commitline-glyph-on-dark.svg icons/commitline-glyph-on-light.svg",
        "icons icons/desktop.svg: icons/desktop.svg icons/desktop-glyph-on-dark.svg icons/desktop-glyph-on-light.svg",
        "icons icons/terminal.svg: icons/terminal.svg icons/terminal-glyph-on-dark.svg icons/terminal-glyph-on-light.svg",
        "icons icons/commander.svg: icons/commander.svg icons/commander-glyph-on-dark.svg icons/commander-glyph-on-light.svg",
        "icons icons/browser.svg: icons/browser.svg icons/browser-glyph-on-dark.svg icons/browser-glyph-on-light.svg",
        "icons icons/browser-small.svg: icons/browser-small.svg",
        "icons icons/noldova.svg: icons/noldova.svg icons/noldova-16.svg icons/noldova-32.svg icons/noldova-64.svg icons/noldova-256.svg",
        "logos logos/noldova-wordmark.svg: logos/noldova-wordmark-on-dark.svg logos/noldova-wordmark-on-light.svg",
        "logos logos/teamrun-wordmark.svg: logos/teamrun-wordmark-on-dark.svg logos/teamrun-wordmark-on-light.svg",
        "logos logos/commitline-wordmark.svg: logos/commitline-wordmark-on-dark.svg logos/commitline-wordmark-on-light.svg",
        "logos logos/commander-wordmark.svg: logos/commander-wordmark-on-dark.svg logos/commander-wordmark-on-light.svg"
      ]),
      JSON.stringify(listed));
  }

  @TestMethod
  public listsTheRasterFilesOfEachIcon(): void {
    const [teamRun] = new BrandAssets().sources();
    const listed = teamRun?.rasterFiles.map(t => `${t.path} ${t.format} ${t.images.map(i => i.size).join(",")}`);

    Assert.areEqual(
      JSON.stringify([
        "icons/teamrun-16.png png 16", "icons/teamrun-32.png png 32", "icons/teamrun-48.png png 48", "icons/teamrun-64.png png 64",
        "icons/teamrun-128.png png 128", "icons/teamrun-180.png png 180", "icons/teamrun-256.png png 256", "icons/teamrun-512.png png 512",
        "icons/teamrun-1024.png png 1024", "icons/teamrun-dock-512.png png 512", "icons/teamrun-dock-1024.png png 1024",
        "icons/teamrun.ico ico 16,24,32,48,64,128,256", "icons/teamrun-favicon.ico ico 16,32,48", "icons/teamrun.icns icns 16,32,64,128,256,512,1024",
        ...["idle", "unread", "running", "both"].flatMap(t => [
          `icons/tray/teamrun/tray-${t}.ico ico 16,20,24,32,40,48`, `icons/tray/teamrun/tray-${t}.png png 32`, `icons/tray/teamrun/tray-${t}@2x.png png 64`,
          `icons/tray/teamrun/tray-${t}Template.png png 16`, `icons/tray/teamrun/tray-${t}Template@2x.png png 32`
        ])
      ]),
      JSON.stringify(listed));
  }

  @TestMethod
  public listsTheTrayFilesOfEveryAppWithOnlyTheTemplateImagesInBlackAlone(): void {
    for (const asset of new BrandAssets().sources()) {
      const app = Object.values(App).find(t => AppIcons.fileOf(t) === asset.path);
      const trays = asset.rasterFiles.filter(t => BrandAssetsTests.isTray(t));

      Assert.areEqual(Object.isUndefined(app) ? 0 : 20, trays.length, asset.path);
      for (const file of trays) {
        for (const image of file.images)
          Assert.areEqual(file.path.includes("Template") ? "#000000" : null, image.colour, file.path);
      }
    }
  }

  @TestMethod
  public async buildsEachTrayImageFromItsIconForItsStateAndPlatform(): Promise<void> {
    const tray = new TrayBuilder();
    for (const app of Object.values(App)) {
      const source = await readFile(AppIcons.fileOf(app), "utf8");
      const asset = new BrandAssets().sources().find(t => t.path === AppIcons.fileOf(app));
      Assert.isDefined(asset, app);
      for (const file of asset.rasterFiles.filter(t => BrandAssetsTests.isTray(t))) {
        const state = Object.values(TrayState).find(t => file.path.includes(`/tray-${t}`));
        Assert.isDefined(state, file.path);
        const style = file.path.includes("Template") ? TrayStyle.Template : TrayStyle.Tile;
        for (const image of file.images) {
          const drawn = await BrandAssetsTests.drawnFromAsync(image, source);
          Assert.areEqual(tray.build(app, drawn, state, style), image.build(drawn), `${file.path} ${image.size}`);
        }
      }
    }
  }

  @TestMethod
  public async shipsEachTrayFileAtItsSizesWithTheTemplateImagesInBlackAloneWithAlpha(): Promise<void> {
    for (const asset of new BrandAssets().sources()) {
      for (const file of asset.rasterFiles.filter(t => BrandAssetsTests.isTray(t))) {
        const pngs = await BrandAssetsTests.pngsOfAsync(file);
        Assert.areEqual(file.images.map(t => `${t.size}x${t.size}`).join(" "), pngs.map(t => `${t.width}x${t.height}`).join(" "), file.path);
        for (const png of pngs.filter(() => file.path.includes("Template"))) {
          for (let y = 0; y < png.height; y++) {
            for (let x = 0; x < png.width; x++) {
              const pixel = png.at(x, y);
              Assert.isTrue(pixel[3] === 0 || BrandAssetsTests.hex(pixel) === "#000000", `${file.path} ${x},${y}`);
            }
          }
        }
      }
    }
  }

  @TestMethod
  public async shipsCommitlinesTrayWithTheDotAtTheTopRightTheRingAtTheBottomRightAGapAroundEachAndOnItsTileForWindowsAndLinux(): Promise<void> {
    Assert.areEqual("#000000/255", await BrandAssetsTests.commitlineTrayPixelAsync("idle", "Template@2x.png", 20, 10));
    Assert.areEqual(0, Number((await BrandAssetsTests.commitlineTrayPixelAsync("unread", "Template@2x.png", 20, 10)).split("/")[1]));
    Assert.areEqual("#000000/255", await BrandAssetsTests.commitlineTrayPixelAsync("unread", "Template@2x.png", 25, 5));
    Assert.areEqual("#000000/255", await BrandAssetsTests.commitlineTrayPixelAsync("running", "Template@2x.png", 30, 25));
    Assert.areEqual(0, Number((await BrandAssetsTests.commitlineTrayPixelAsync("running", "Template@2x.png", 25, 25)).split("/")[1]));
    Assert.areEqual("#0c8a76/255", await BrandAssetsTests.commitlineTrayPixelAsync("idle", ".png", 24, 6));
    Assert.areEqual("#ffffff/255", await BrandAssetsTests.commitlineTrayPixelAsync("unread", ".png", 24, 6));
    Assert.areNotEqual("#0c8a76/255", await BrandAssetsTests.commitlineTrayPixelAsync("idle", ".png", 20, 10));
    Assert.areEqual("#0c8a76/255", await BrandAssetsTests.commitlineTrayPixelAsync("unread", ".png", 20, 10));
    Assert.areEqual("#ffffff/255", await BrandAssetsTests.commitlineTrayPixelAsync("running", ".png", 28, 24));
    Assert.areEqual("#0c8a76/255", await BrandAssetsTests.commitlineTrayPixelAsync("running", ".png", 24, 24));
    Assert.areEqual("#ffffff/255", await BrandAssetsTests.commitlineTrayPixelAsync("both", ".png", 24, 6));
    Assert.areEqual("#ffffff/255", await BrandAssetsTests.commitlineTrayPixelAsync("both", ".png", 28, 24));
    Assert.areEqual(0, Number((await BrandAssetsTests.commitlineTrayPixelAsync("both", ".png", 31, 0)).split("/")[1]));
  }

  @TestMethod
  public async buildsEachRasterImageFromItsIconAtItsSizeAndEachDockImageOnTheGrid(): Promise<void> {
    const icons = new IconBuilder();
    const dock = new DockIcon();
    for (const asset of new BrandAssets().sources().filter(t => t.rasterFiles.length > 0)) {
      const source = await readFile(asset.path, "utf8");
      const app = Object.values(App).find(t => AppIcons.fileOf(t) === asset.path);
      for (const file of asset.rasterFiles.filter(t => !BrandAssetsTests.isTray(t))) {
        const isDock = file.format === RasterFormat.Icns || file.path.includes("-dock-");
        for (const image of file.images) {
          const drawn = await BrandAssetsTests.drawnFromAsync(image, source);
          const icon = BrandAssetsTests.iconOf(icons, app, drawn, isDock ? dock.tileAt(image.size) : image.size);
          Assert.areEqual(isDock ? dock.build(icon) : icon, image.build(drawn), `${file.path} ${image.size}`);
        }
      }
    }
  }

  @TestMethod
  public drawsBrowsersTilesUnder32PixelsFromItsSmallVersionAndNoOtherImage(): void {
    const small: string[] = [];
    for (const file of new BrandAssets().sources().flatMap(t => t.rasterFiles))
      for (const image of file.images.filter(t => !Object.isNull(t.path)))
        small.push(`${file.path} ${image.size} ${image.path}`);

    const trays = ["idle", "unread", "running", "both"].flatMap(t => [16, 20, 24].map(size => `icons/tray/browser/tray-${t}.ico ${size}`));

    const icons = ["browser-16.png 16", "browser.ico 16", "browser.ico 24", "browser-favicon.ico 16", "browser.icns 16", "browser.icns 32"].map(t => `icons/${t}`);
    Assert.areEqual([...icons, ...trays].map(t => `${t} icons/browser-small.svg`).join("\n"), small.join("\n"));
  }

  @TestMethod
  public async shipsBrowsers16PixelIconWithTheSmallVersionsFilledPlanet(): Promise<void> {
    const small = new PngPixels(await BrandAssetsTests.shippedAsync("icons/browser-16.png"));
    const large = new PngPixels(await BrandAssetsTests.shippedAsync("icons/browser-32.png"));

    Assert.areEqual("#ffffff", BrandAssetsTests.hex(small.at(7, 6)));
    Assert.areEqual("#7048e8", BrandAssetsTests.hex(large.at(15, 13)));
  }

  @TestMethod
  public async shipsEachPngAtItsSizeWithTransparentCornersAndTheTileBetweenThem(): Promise<void> {
    for (const asset of new BrandAssets().sources()) {
      const tile = BrandAssetsTests.tileOf(asset.path);
      for (const file of asset.rasterFiles.filter(t => t.format === RasterFormat.Png && !BrandAssetsTests.isTray(t))) {
        const [image] = file.images;
        Assert.isDefined(image, file.path);
        const png = new PngPixels(await BrandAssetsTests.shippedAsync(file.path));
        BrandAssetsTests.checkImage(png, image.size, tile, file.path.includes("-dock-"), file.path);
      }
    }
  }

  @TestMethod
  public async shipsEachIcoAndIcnsHoldingItsSizesAsPngsWithTransparentCornersAndTheTileBetweenThem(): Promise<void> {
    for (const asset of new BrandAssets().sources()) {
      const tile = BrandAssetsTests.tileOf(asset.path);
      for (const file of asset.rasterFiles.filter(t => t.format !== RasterFormat.Png && !BrandAssetsTests.isTray(t))) {
        const bytes = await BrandAssetsTests.shippedAsync(file.path);
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const sizes = file.images.map(t => t.size);
        if (file.format === RasterFormat.Ico) {
          const found = sizes.map((_, index) => {
            const entry = 6 + 16 * index;
            const png = new PngPixels(bytes.subarray(view.getUint32(entry + 12, true), view.getUint32(entry + 12, true) + view.getUint32(entry + 8, true)));
            BrandAssetsTests.checkImage(png, png.width, tile, false, `${file.path} ${png.width}`);

            return `${bytes[entry] === 0 ? 256 : bytes[entry]}=${png.width}`;
          });

          Assert.areEqual(view.getUint16(4, true), sizes.length, file.path);
          Assert.areEqual(sizes.map(t => `${t}=${t}`).join(" "), found.join(" "), file.path);
        }
        else {
          const found: string[] = [];
          for (let offset = 8; offset < bytes.length; offset += view.getUint32(offset + 4)) {
            const png = new PngPixels(bytes.subarray(offset + 8, offset + view.getUint32(offset + 4)));
            BrandAssetsTests.checkImage(png, png.width, tile, true, `${file.path} ${png.width}`);
            found.push(`${String.fromCharCode(...bytes.subarray(offset, offset + 4))}=${png.width}`);
          }

          Assert.areEqual("icp4=16 icp5=32 ic11=32 icp6=64 ic12=64 ic07=128 ic08=256 ic13=256 ic09=512 ic14=512 ic10=1024", found.join(" "), file.path);
          Assert.areEqual(bytes.length, view.getUint32(4), file.path);
        }
      }
    }
  }

  @TestMethod
  public async shipsEachBuiltFileAsItsSourceBuildsItNow(): Promise<void> {
    for (const asset of new BrandAssets().sources()) {
      const source = await readFile(asset.path, "utf8");
      for (const builtFile of asset.builtFiles) {
        const shipped = await readFile(fileURLToPath(import.meta.resolve(`@noldova/brand/${builtFile.path}`)), "utf8");

        Assert.areEqual(builtFile.build(source), shipped, builtFile.path);
      }
    }
  }

  @TestMethod
  public async shipsNoldovaSansRoundedBoldAsOpenTypeAndWoff2WithItsLicence(): Promise<void> {
    const font = new NoldovaSansRounded(await readFile(NoldovaSansRounded.source, "utf8"));
    const otf = await BrandAssetsTests.shippedAsync("fonts/noldova-sans-rounded-bold.otf");
    const woff2 = await BrandAssetsTests.shippedAsync("fonts/noldova-sans-rounded-bold.woff2");
    const sfnt = SfntFile.read(otf);
    const maxp = sfnt.tableOf("maxp").data;
    const names = String.fromCharCode(...sfnt.tableOf("name").data.filter(t => t !== 0));
    const header = new DataView(woff2.buffer, woff2.byteOffset, woff2.byteLength);

    Assert.areEqual("OTTO", new TextDecoder().decode(otf.subarray(0, 4)));
    Assert.isTrue(["CFF ", "GPOS", "cmap", "hmtx"].every(t => sfnt.tables.some(table => table.tag === t)));
    Assert.areEqual(font.characters.length + 1, new DataView(maxp.buffer, maxp.byteOffset, maxp.byteLength).getUint16(4));
    Assert.areEqual(1, sfnt.tableOf("head").data[45]);
    Assert.areEqual([...sfnt.tableOf("head").data.subarray(20, 28)].join(","), [...sfnt.tableOf("head").data.subarray(28, 36)].join(","));
    Assert.isTrue(names.includes("Noldova Sans Rounded") && names.includes("SIL Open Font License"));
    Assert.areEqual("wOF2", new TextDecoder().decode(woff2.subarray(0, 4)));
    Assert.areEqual(otf.length, header.getUint32(16));
    Assert.areEqual(await readFile("fonts/noldova-sans-rounded/OFL.txt", "utf8"), await readFile(fileURLToPath(import.meta.resolve("@noldova/brand/fonts/OFL.txt")), "utf8"));
  }

  @TestMethod
  public async acceptsTheRepositorysFoldersAsTheyAre(): Promise<void> {
    const assets = new BrandAssets();
    for (const folder of assets.folders())
      assets.checkFolder(folder, await readdir(folder));
  }

  @TestMethod
  public refusesAFolderWithAFileTooManyOrTooFew(): void {
    const assets = new BrandAssets();
    const extra = Assert.throws(
      () => assets.checkFolder("logos", ["commander-wordmark.svg", "commitline-wordmark.svg", "noldova-wordmark.svg", "teamrun-wordmark.svg", "other.svg"]),
      BrandException);
    const missing = Assert.throws(() => assets.checkFolder("logos", ["noldova-wordmark.svg", "teamrun-wordmark.svg"]), BrandException);

    Assert.areEqual(
      "logos/ must hold exactly logos/commander-wordmark.svg, logos/commitline-wordmark.svg, logos/noldova-wordmark.svg, logos/teamrun-wordmark.svg, "
        + "one source for each, but holds logos/commander-wordmark.svg, logos/commitline-wordmark.svg, logos/noldova-wordmark.svg, logos/other.svg, logos/teamrun-wordmark.svg.",
      extra.message);
    Assert.areEqual(
      "logos/ must hold exactly logos/commander-wordmark.svg, logos/commitline-wordmark.svg, logos/noldova-wordmark.svg, logos/teamrun-wordmark.svg, "
        + "one source for each, but holds logos/noldova-wordmark.svg, logos/teamrun-wordmark.svg.",
      missing.message);
  }

  private static async drawnFromAsync(image: RasterImage, source: string): Promise<string> {
    return Object.isNull(image.path) ? source : await readFile(image.path, "utf8");
  }

  private static checkImage(pixels: PngPixels, size: number, tile: string, isDock: boolean, label: string): void {
    const start = isDock ? size * DockIcon.inset / DockIcon.canvas : 0;
    const extent = isDock ? new DockIcon().tileAt(size) : size;
    const middle = Math.round(size / 2);

    Assert.areEqual(`${size}x${size}`, `${pixels.width}x${pixels.height}`, label);
    Assert.isTrue(BrandAssetsTests.alphaAt(pixels, 0, 0) < BrandAssetsTests.CLEAR_ALPHA, label);
    Assert.areEqual(tile, BrandAssetsTests.hex(pixels.at(Math.ceil(start + extent * 0.06), middle)), label);
    Assert.areEqual(isDock, BrandAssetsTests.alphaAt(pixels, Math.floor(start / 2), middle) < BrandAssetsTests.CLEAR_ALPHA, label);
  }

  private static alphaAt(pixels: PngPixels, x: number, y: number): number {
    const alpha = pixels.at(x, y)[3];
    Assert.isDefined(alpha, `${x},${y}`);

    return alpha;
  }

  private static async commitlineTrayPixelAsync(state: string, file: string, x: number, y: number): Promise<string> {
    const pixels = new PngPixels(await BrandAssetsTests.shippedAsync(`icons/tray/commitline/tray-${state}${file}`));

    return `${BrandAssetsTests.hex(pixels.at(x, y))}/${BrandAssetsTests.alphaAt(pixels, x, y)}`;
  }

  private static iconOf(icons: IconBuilder, app: App | undefined, source: string, size: number): string {
    return Object.isUndefined(app) ? icons.buildNoldova(source, size) : icons.build(app, source);
  }

  private static isTray(file: RasterFile): boolean {
    return file.path.startsWith("icons/tray/");
  }

  private static async pngsOfAsync(file: RasterFile): Promise<PngPixels[]> {
    const bytes = await BrandAssetsTests.shippedAsync(file.path);
    if (file.format === RasterFormat.Png)
      return [new PngPixels(bytes)];

    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

    return file.images.map((_, index) => {
      const entry = 6 + 16 * index;

      return new PngPixels(bytes.subarray(view.getUint32(entry + 12, true), view.getUint32(entry + 12, true) + view.getUint32(entry + 8, true)));
    });
  }

  private static async shippedAsync(path: string): Promise<Uint8Array> {
    return new Uint8Array(await readFile(fileURLToPath(import.meta.resolve(`@noldova/brand/${path}`))));
  }

  private static tileOf(path: string): string {
    const app = Object.values(App).find(t => AppIcons.fileOf(t) === path);

    return Object.isUndefined(app) ? NoldovaIcon.tileColour : AppIcons.colourOf(app);
  }

  private static hex(pixel: readonly number[]): string {
    return `#${pixel.slice(0, 3).map(t => t.toString(16).padStart(2, "0")).join(String.empty)}`;
  }
}
