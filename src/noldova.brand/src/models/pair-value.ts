/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class PairValue {
  public readonly second: number;
  public readonly value: number;

  public constructor(second: number, value: number) {
    this.second = second;
    this.value = value;
  }
}
