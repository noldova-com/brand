/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { RasterFormat } from "../enums/raster-format.js";
import { IconContainers } from "../services/icon-containers.js";
import { RasterFile } from "./raster-file.js";
import { RenderedImage } from "./rendered-image.js";

export class IcnsFile extends RasterFile {
  public readonly format: RasterFormat = RasterFormat.Icns;

  protected contain(rendered: readonly RenderedImage[]): Uint8Array {
    return new IconContainers().icns(rendered);
  }
}
