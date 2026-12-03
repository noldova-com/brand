/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class KerningPair {
  public readonly left: string;
  public readonly right: string;
  public readonly value: number;

  public constructor(left: string, right: string, value: number) {
    this.left = left;
    this.right = right;
    this.value = value;
  }
}
