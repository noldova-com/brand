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
import { RasterFormat } from "../enums/raster-format.js";
import { BrandException } from "../exceptions/brand.exception.js";
import { AppIcons } from "../models/app-icons.js";
import { AssetSource } from "../models/asset-source.js";
import { BuiltFile } from "../models/built-file.js";
import { Logos } from "../models/logos.js";
import { NoldovaIcon } from "../models/noldova-icon.js";
import { RasterFile } from "../models/raster-file.js";
import { RasterImage } from "../models/raster-image.js";
import { Resources } from "../resources.js";
import { DockIcon } from "./dock-icon.js";
import { IconBuilder } from "./icon-builder.js";
import { LogoBuilder } from "./logo-builder.js";

export class BrandAssets {
  private static readonly DOCK_SIZES: readonly number[] = [512, 1024];
  private static readonly FAVICON_SIZES: readonly number[] = [16, 32, 48];
  private static readonly ICNS_SIZES: readonly number[] = [16, 32, 64, 128, 256, 512, 1024];
  private static readonly ICO_SIZES: readonly number[] = [16, 24, 32, 48, 64, 128, 256];
  private static readonly PNG_SIZES: readonly number[] = [16, 32, 48, 64, 128, 180, 256, 512, 1024];

  public folders(): string[] {
    return [Resources.iconsFolder, Resources.logosFolder];
  }

  public sources(): AssetSource[] {
    const icons = new IconBuilder();
    const logos = new LogoBuilder();
    const sources: AssetSource[] = [];
    for (const app of Object.values(App)) {
      const file = AppIcons.fileOf(app);
      const build = (source: string): string => icons.build(app, source);
      sources.push(new AssetSource(Resources.iconsFolder, file, [new BuiltFile(file, build)], BrandAssets.rasterFilesOf(app, build)));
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
    const dock = new DockIcon();
    const images = (sizes: readonly number[]): RasterImage[] => sizes.map(size => new RasterImage(size, (source: string) => buildAt(source, size)));
    const dockImages = (sizes: readonly number[]): RasterImage[] => sizes.map(size => new RasterImage(size, (source: string) => dock.build(buildAt(source, dock.tileAt(size)))));
    const files: RasterFile[] = [];
    for (const size of BrandAssets.PNG_SIZES)
      files.push(new RasterFile(Resources.formatPngFile(name, size), RasterFormat.Png, images([size])));

    for (const size of BrandAssets.DOCK_SIZES)
      files.push(new RasterFile(Resources.formatDockPngFile(name, size), RasterFormat.Png, dockImages([size])));

    files.push(new RasterFile(Resources.formatIcoFile(name), RasterFormat.Ico, images(BrandAssets.ICO_SIZES)));
    files.push(new RasterFile(Resources.formatFaviconFile(name), RasterFormat.Ico, images(BrandAssets.FAVICON_SIZES)));
    files.push(new RasterFile(Resources.formatIcnsFile(name), RasterFormat.Icns, dockImages(BrandAssets.ICNS_SIZES)));

    return files;
  }
}
