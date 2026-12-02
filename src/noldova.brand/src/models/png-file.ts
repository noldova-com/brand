/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { RasterFormat } from "../enums/raster-format.js";
import { BrandException } from "../exceptions/brand.exception.js";
import { Resources } from "../resources.js";
import { RasterFile } from "./raster-file.js";
import { RenderedImage } from "./rendered-image.js";

export class PngFile extends RasterFile {
  public readonly format: RasterFormat = RasterFormat.Png;

  protected contain(rendered: readonly RenderedImage[]): Uint8Array {
    const [image] = rendered;
    if (Object.isUndefined(image) || rendered.length !== 1)
      throw new BrandException(Resources.formatNotOnePng(this.path, String(rendered.length)));

    return image.png;
  }
}
