/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { BuiltFile } from "./built-file.js";
import { RasterFile } from "./raster-file.js";

export class AssetSource {
  public readonly builtFiles: readonly BuiltFile[];
  public readonly folder: string;
  public readonly path: string;
  public readonly rasterFiles: readonly RasterFile[];

  public constructor(folder: string, path: string, builtFiles: readonly BuiltFile[], rasterFiles: readonly RasterFile[] = []) {
    this.builtFiles = builtFiles;
    this.folder = folder;
    this.path = path;
    this.rasterFiles = rasterFiles;
  }
}
