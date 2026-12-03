/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class SfntTable {
  public readonly tag: string;
  public readonly data: Uint8Array;

  public constructor(tag: string, data: Uint8Array) {
    this.tag = tag;
    this.data = data;
  }
}
