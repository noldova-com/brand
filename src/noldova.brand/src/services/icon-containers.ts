/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { BrandException } from "../exceptions/brand.exception.js";
import { RenderedImage } from "../models/rendered-image.js";
import { Resources } from "../resources.js";

export class IconContainers {
  private static readonly ICNS_HEADER: number = 8;
  private static readonly ICNS_MAGIC: string = "icns";
  private static readonly ICNS_TYPES: ReadonlyMap<number, readonly string[]> = new Map([
    [16, ["icp4"]],
    [32, ["icp5", "ic11"]],
    [64, ["icp6", "ic12"]],
    [128, ["ic07"]],
    [256, ["ic08", "ic13"]],
    [512, ["ic09", "ic14"]],
    [1024, ["ic10"]]
  ]);
  private static readonly ICO_ENTRY: number = 16;
  private static readonly ICO_HEADER: number = 6;
  private static readonly ICO_LARGEST: number = 256;
  private static readonly ICO_BITS: number = 32;
  private static readonly ICO_TYPE: number = 1;

  public ico(images: readonly RenderedImage[]): Uint8Array {
    for (const image of images) {
      if (!Number.isInteger(image.size) || image.size < 1 || image.size > IconContainers.ICO_LARGEST)
        throw new BrandException(Resources.formatNotAnIcoSize(String(image.size)));
    }

    const dataStart = IconContainers.ICO_HEADER + IconContainers.ICO_ENTRY * images.length;
    const bytes = new Uint8Array(dataStart + images.reduce((total, t) => total + t.png.length, 0));
    const view = new DataView(bytes.buffer);
    view.setUint16(2, IconContainers.ICO_TYPE, true);
    view.setUint16(4, images.length, true);
    let offset = dataStart;
    images.forEach((image, index) => {
      const entry = IconContainers.ICO_HEADER + IconContainers.ICO_ENTRY * index;
      const side = image.size === IconContainers.ICO_LARGEST ? 0 : image.size;
      view.setUint8(entry, side);
      view.setUint8(entry + 1, side);
      view.setUint16(entry + 4, 1, true);
      view.setUint16(entry + 6, IconContainers.ICO_BITS, true);
      view.setUint32(entry + 8, image.png.length, true);
      view.setUint32(entry + 12, offset, true);
      bytes.set(image.png, offset);
      offset += image.png.length;
    });

    return bytes;
  }

  public icns(images: readonly RenderedImage[]): Uint8Array {
    const chunks: { type: string; png: Uint8Array }[] = [];
    for (const image of images) {
      const types = IconContainers.ICNS_TYPES.get(image.size);
      if (types === undefined)
        throw new BrandException(Resources.formatNotAnIcnsSize(String(image.size), [...IconContainers.ICNS_TYPES.keys()].join(Resources.listJoin)));

      for (const type of types)
        chunks.push({ type, png: image.png });
    }

    const bytes = new Uint8Array(IconContainers.ICNS_HEADER + chunks.reduce((total, t) => total + IconContainers.ICNS_HEADER + t.png.length, 0));
    const view = new DataView(bytes.buffer);
    IconContainers.writeType(bytes, 0, IconContainers.ICNS_MAGIC);
    view.setUint32(4, bytes.length);
    let offset = IconContainers.ICNS_HEADER;
    for (const chunk of chunks) {
      IconContainers.writeType(bytes, offset, chunk.type);
      view.setUint32(offset + 4, IconContainers.ICNS_HEADER + chunk.png.length);
      bytes.set(chunk.png, offset + IconContainers.ICNS_HEADER);
      offset += IconContainers.ICNS_HEADER + chunk.png.length;
    }

    return bytes;
  }

  private static writeType(bytes: Uint8Array, offset: number, type: string): void {
    for (let index = 0; index < type.length; index++)
      bytes[offset + index] = type.charCodeAt(index);
  }
}
