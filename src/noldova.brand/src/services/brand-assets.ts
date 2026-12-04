/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { App } from "../enums/app.js";
import { Background } from "../enums/background.js";
import { Logo } from "../enums/logo.js";
import { TrayState } from "../enums/tray-state.js";
import { TrayStyle } from "../enums/tray-style.js";
import { BrandException } from "../exceptions/brand.exception.js";
import { AppIcons } from "../models/app-icons.js";
import { AssetSource } from "../models/asset-source.js";
import { BuiltFile } from "../models/built-file.js";
import { Logos } from "../models/logos.js";
import { NoldovaIcon } from "../models/noldova-icon.js";
import { IcnsFile } from "../models/icns-file.js";
import { IcoFile } from "../models/ico-file.js";
import { PngFile } from "../models/png-file.js";
import { RasterFile } from "../models/raster-file.js";
import { RasterImage } from "../models/raster-image.js";
import { Resources } from "../resources.js";
import { DockIcon } from "./dock-icon.js";
import { GlyphBuilder } from "./glyph-builder.js";
import { IconBuilder } from "./icon-builder.js";
import { LogoBuilder } from "./logo-builder.js";
import { TrayBuilder } from "./tray-builder.js";

export class BrandAssets {
  private static readonly DOCK_SIZES: readonly number[] = [512, 1024];
  private static readonly FAVICON_SIZES: readonly number[] = [16, 32, 48];
  private static readonly ICNS_SIZES: readonly number[] = [16, 32, 64, 128, 256, 512, 1024];
  private static readonly ICO_SIZES: readonly number[] = [16, 24, 32, 48, 64, 128, 256];
  private static readonly PNG_SIZES: readonly number[] = [16, 32, 48, 64, 128, 180, 256, 512, 1024];
  private static readonly TRAY_ICO_SIZES: readonly number[] = [16, 20, 24, 32, 40, 48];
  private static readonly TRAY_PNG_SIZE: number = 32;
  private static readonly TRAY_TEMPLATE_SIZE: number = 16;

  public folders(): string[] {
    return [Resources.iconsFolder, Resources.logosFolder];
  }

  public sources(): AssetSource[] {
    const icons = new IconBuilder();
    const glyphs = new GlyphBuilder();
    const logos = new LogoBuilder();
    const sources: AssetSource[] = [];
    for (const app of Object.values(App)) {
      const file = AppIcons.fileOf(app);
      const rasterFiles = [...BrandAssets.rasterFilesOf(app, (source: string) => icons.build(app, source)), ...BrandAssets.trayFilesOf(app)];
      const glyphFiles = Object.values(Background).map(t => new BuiltFile(AppIcons.glyphFileOf(app, t), (source: string) => glyphs.build(app, t, source)));
      sources.push(new AssetSource(Resources.iconsFolder, file, [new BuiltFile(file, (source: string) => icons.build(app, source)), ...glyphFiles], rasterFiles));
    }

    const noldovaFiles = [new BuiltFile(NoldovaIcon.file, (source: string) => icons.buildNoldova(source))];
    for (const size of NoldovaIcon.sizes)
      noldovaFiles.push(new BuiltFile(NoldovaIcon.fileAt(size), (source: string) => icons.buildNoldova(source, size)));

    sources.push(new AssetSource(Resources.iconsFolder, NoldovaIcon.file, noldovaFiles, BrandAssets.rasterFilesOf(Resources.noldovaFileName, (source: string, size: number) => icons.buildNoldova(source, size))));
    for (const logo of Object.values(Logo)) {
      const files: BuiltFile[] = [];
      for (const background of Object.values(Background))
        files.push(new BuiltFile(Logos.fileOf(logo, background), (source: string) => logos.build(logo, background, source)));

      sources.push(new AssetSource(Resources.logosFolder, Logos.sourceOf(logo), files));
    }

    return sources;
  }

  public checkFolder(folder: string, fileNames: readonly string[]): void {
    const expected = this.sources().filter(t => t.folder === folder).map(t => t.path).sort().join(Resources.listJoin);
    const found = fileNames.map(t => Resources.formatFolderFile(folder, t)).sort().join(Resources.listJoin);
    if (expected !== found)
      throw new BrandException(Resources.formatFolderFiles(folder, expected, found));
  }

  private static rasterFilesOf(name: string, buildAt: (source: string, size: number) => string): RasterFile[] {
    const files: RasterFile[] = [];
    for (const size of BrandAssets.PNG_SIZES)
      files.push(new PngFile(Resources.formatPngFile(name, size), BrandAssets.imagesOf([size], buildAt)));

    for (const size of BrandAssets.DOCK_SIZES)
      files.push(new PngFile(Resources.formatDockPngFile(name, size), BrandAssets.dockImagesOf([size], buildAt)));

    files.push(new IcoFile(Resources.formatIcoFile(name), BrandAssets.imagesOf(BrandAssets.ICO_SIZES, buildAt)));
    files.push(new IcoFile(Resources.formatFaviconFile(name), BrandAssets.imagesOf(BrandAssets.FAVICON_SIZES, buildAt)));
    files.push(new IcnsFile(Resources.formatIcnsFile(name), BrandAssets.dockImagesOf(BrandAssets.ICNS_SIZES, buildAt)));

    return files;
  }

  private static trayFilesOf(app: App): RasterFile[] {
    const files: RasterFile[] = [];
    for (const state of Object.values(TrayState)) {
      files.push(new IcoFile(Resources.formatTrayFile(app, state, Resources.trayIcoSuffix), BrandAssets.trayImagesOf(app, state, BrandAssets.TRAY_ICO_SIZES, TrayStyle.Tile)));
      files.push(new PngFile(Resources.formatTrayFile(app, state, Resources.trayPngSuffix), BrandAssets.trayImagesOf(app, state, [BrandAssets.TRAY_PNG_SIZE], TrayStyle.Tile)));
      files.push(new PngFile(Resources.formatTrayFile(app, state, Resources.trayPngLargeSuffix), BrandAssets.trayImagesOf(app, state, [2 * BrandAssets.TRAY_PNG_SIZE], TrayStyle.Tile)));
      files.push(new PngFile(Resources.formatTrayFile(app, state, Resources.trayTemplateSuffix), BrandAssets.trayImagesOf(app, state, [BrandAssets.TRAY_TEMPLATE_SIZE], TrayStyle.Template)));
      files.push(new PngFile(Resources.formatTrayFile(app, state, Resources.trayTemplateLargeSuffix), BrandAssets.trayImagesOf(app, state, [2 * BrandAssets.TRAY_TEMPLATE_SIZE], TrayStyle.Template)));
    }

    return files;
  }

  private static imagesOf(sizes: readonly number[], buildAt: (source: string, size: number) => string): RasterImage[] {
    return sizes.map(size => new RasterImage(size, (source: string) => buildAt(source, size)));
  }

  private static dockImagesOf(sizes: readonly number[], buildAt: (source: string, size: number) => string): RasterImage[] {
    const dock = new DockIcon();

    return sizes.map(size => new RasterImage(size, (source: string) => dock.build(buildAt(source, dock.tileAt(size)))));
  }

  private static trayImagesOf(app: App, state: TrayState, sizes: readonly number[], style: TrayStyle): RasterImage[] {
    const tray = new TrayBuilder();
    const colour = style === TrayStyle.Template ? Resources.templateColour : null;

    return sizes.map(size => new RasterImage(size, (source: string) => tray.build(app, source, state, style), colour));
  }
}
