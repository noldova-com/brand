/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class RasterImage {
  private readonly builder: (source: string) => string;
  public readonly colour: string | null;
  public readonly path: string | null;
  public readonly size: number;

  public constructor(size: number, builder: (source: string) => string, colour: string | null = null, path: string | null = null) {
    this.builder = builder;
    this.colour = colour;
    this.path = path;
    this.size = size;
  }

  public build(source: string): string {
    return this.builder(source);
  }
}
