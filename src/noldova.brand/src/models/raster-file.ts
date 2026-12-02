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
import { IconContainers } from "../services/icon-containers.js";
import { RasterImage } from "./raster-image.js";
import { RenderedImage } from "./rendered-image.js";

export class RasterFile {
  public readonly format: RasterFormat;
  public readonly images: readonly RasterImage[];
  public readonly path: string;

  public constructor(path: string, format: RasterFormat, images: readonly RasterImage[]) {
    this.format = format;
    this.images = images;
    this.path = path;
  }

  public write(rendered: readonly RenderedImage[]): Uint8Array {
    const expected = this.images.map(t => t.size).join(Resources.listJoin);
    const found = rendered.map(t => t.size).join(Resources.listJoin);
    if (expected !== found)
      throw new BrandException(Resources.formatRenderedSizes(this.path, expected, found));

    const containers = new IconContainers();
    switch (this.format) {
      case RasterFormat.Png:
        return RasterFile.single(this.path, rendered);
      case RasterFormat.Ico:
        return containers.ico(rendered);
      case RasterFormat.Icns:
        return containers.icns(rendered);
    }
  }

  private static single(path: string, rendered: readonly RenderedImage[]): Uint8Array {
    const [image] = rendered;
    if (image === undefined || rendered.length !== 1)
      throw new BrandException(Resources.formatNotOnePng(path, String(rendered.length)));

    return image.png;
  }
}
