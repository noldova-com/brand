/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class BuiltFile {
  private readonly builder: (source: string) => string;
  public readonly path: string;

  public constructor(path: string, builder: (source: string) => string) {
    this.builder = builder;
    this.path = path;
  }

  public build(source: string): string {
    return this.builder(source);
  }
}
