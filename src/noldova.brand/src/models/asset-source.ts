/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { BuiltFile } from "./built-file.js";

export class AssetSource {
  public readonly builtFiles: readonly BuiltFile[];
  public readonly folder: string;
  public readonly path: string;

  public constructor(folder: string, path: string, builtFiles: readonly BuiltFile[]) {
    this.builtFiles = builtFiles;
    this.folder = folder;
    this.path = path;
  }
}
