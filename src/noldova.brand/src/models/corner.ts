/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class Corner {
  public readonly turn: number;
  public readonly radius: number;
  public readonly inner: boolean;

  public constructor(turn: number, radius: number, inner: boolean) {
    this.turn = turn;
    this.radius = radius;
    this.inner = inner;
  }

  public get reach(): number {
    return this.radius * Math.tan(this.turn / 2);
  }
}
