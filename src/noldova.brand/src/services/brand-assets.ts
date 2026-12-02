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
import { BrandException } from "../exceptions/brand.exception.js";
import { AppIcons } from "../models/app-icons.js";
import { AssetSource } from "../models/asset-source.js";
import { BuiltFile } from "../models/built-file.js";
import { Logos } from "../models/logos.js";
import { NoldovaIcon } from "../models/noldova-icon.js";
import { Resources } from "../resources.js";
import { IconBuilder } from "./icon-builder.js";
import { LogoBuilder } from "./logo-builder.js";

export class BrandAssets {
  public folders(): string[] {
    return [Resources.iconsFolder, Resources.logosFolder];
  }

  public sources(): AssetSource[] {
    const icons = new IconBuilder();
    const logos = new LogoBuilder();
    const sources: AssetSource[] = [];
    for (const app of Object.values(App)) {
      const file = AppIcons.fileOf(app);
      sources.push(new AssetSource(Resources.iconsFolder, file, [new BuiltFile(file, (source: string) => icons.build(app, source))]));
    }

    const noldovaFiles = [new BuiltFile(NoldovaIcon.file, (source: string) => icons.buildNoldova(source))];
    for (const size of NoldovaIcon.sizes)
      noldovaFiles.push(new BuiltFile(NoldovaIcon.fileAt(size), (source: string) => icons.buildNoldova(source, size)));

    sources.push(new AssetSource(Resources.iconsFolder, NoldovaIcon.file, noldovaFiles));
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
}
