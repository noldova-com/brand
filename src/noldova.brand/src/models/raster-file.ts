/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { RasterFormat } from "../enums/raster-format.js";
import { BrandException } from "../exceptions/brand.exception.js";
import { Resources } from "../resources.js";
import { RasterImage } from "./raster-image.js";
import { RenderedImage } from "./rendered-image.js";

export abstract class RasterFile {
  public abstract readonly format: RasterFormat;
  public readonly images: readonly RasterImage[];
  public readonly path: string;

  public constructor(path: string, images: readonly RasterImage[]) {
    this.images = images;
    this.path = path;
  }

  public write(rendered: readonly RenderedImage[]): Uint8Array {
    const expected = this.images.map(t => t.size).join(Resources.listJoin);
    const found = rendered.map(t => t.size).join(Resources.listJoin);
    if (expected !== found)
      throw new BrandException(Resources.formatRenderedSizes(this.path, expected, found));

    return this.contain(rendered);
  }

  protected abstract contain(rendered: readonly RenderedImage[]): Uint8Array;
}
