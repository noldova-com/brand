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
import { App, AppIcons, BrandAssets, BrandException, DockIcon, IconBuilder, NoldovaIcon, NoldovaSansRounded, RasterFormat, SfntFile } from "@noldova/brand";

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
        "icons icons/teamrun.svg: icons/teamrun.svg",
        "icons icons/commitline.svg: icons/commitline.svg",
        "icons icons/desktop.svg: icons/desktop.svg",
        "icons icons/terminal.svg: icons/terminal.svg",
        "icons icons/commander.svg: icons/commander.svg",
        "icons icons/browser.svg: icons/browser.svg",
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
        "icons/teamrun.ico ico 16,24,32,48,64,128,256", "icons/teamrun-favicon.ico ico 16,32,48", "icons/teamrun.icns icns 16,32,64,128,256,512,1024"
      ]),
      JSON.stringify(listed));
  }

  @TestMethod
  public async buildsEachRasterImageFromItsIconAtItsSizeAndEachDockImageOnTheGrid(): Promise<void> {
    const icons = new IconBuilder();
    const dock = new DockIcon();
    for (const asset of new BrandAssets().sources().filter(t => t.rasterFiles.length > 0)) {
      const source = await readFile(asset.path, "utf8");
      const app = Object.values(App).find(t => AppIcons.fileOf(t) === asset.path);
      const iconAt = (size: number): string => Object.isUndefined(app) ? icons.buildNoldova(source, size) : icons.build(app, source);
      for (const file of asset.rasterFiles) {
        const isDock = file.format === RasterFormat.Icns || file.path.includes("-dock-");
        for (const image of file.images)
          Assert.areEqual(isDock ? dock.build(iconAt(dock.tileAt(image.size))) : iconAt(image.size), image.build(source), `${file.path} ${image.size}`);
      }
    }
  }

  @TestMethod
  public async shipsEachPngAtItsSizeWithTransparentCornersAndTheTileBetweenThem(): Promise<void> {
    for (const asset of new BrandAssets().sources()) {
      const tile = BrandAssetsTests.tileOf(asset.path);
      for (const file of asset.rasterFiles.filter(t => t.format === RasterFormat.Png)) {
        const [image] = file.images;
        const png = new PngPixels(await BrandAssetsTests.shippedAsync(file.path));
        BrandAssetsTests.checkImage(png, image?.size ?? 0, tile, file.path.includes("-dock-"), file.path);
      }
    }
  }

  @TestMethod
  public async shipsEachIcoAndIcnsHoldingItsSizesAsPngsWithTransparentCornersAndTheTileBetweenThem(): Promise<void> {
    for (const asset of new BrandAssets().sources()) {
      const tile = BrandAssetsTests.tileOf(asset.path);
      for (const file of asset.rasterFiles.filter(t => t.format !== RasterFormat.Png)) {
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

  private static checkImage(pixels: PngPixels, size: number, tile: string, isDock: boolean, label: string): void {
    const start = isDock ? size * DockIcon.inset / DockIcon.canvas : 0;
    const extent = isDock ? new DockIcon().tileAt(size) : size;
    const middle = Math.round(size / 2);

    Assert.areEqual(`${size}x${size}`, `${pixels.width}x${pixels.height}`, label);
    Assert.isTrue((pixels.at(0, 0)[3] ?? 255) < BrandAssetsTests.CLEAR_ALPHA, label);
    Assert.areEqual(tile, BrandAssetsTests.hex(pixels.at(Math.ceil(start + extent * 0.06), middle)), label);
    Assert.areEqual(isDock, (pixels.at(Math.floor(start / 2), middle)[3] ?? 255) < BrandAssetsTests.CLEAR_ALPHA, label);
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
