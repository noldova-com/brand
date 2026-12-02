/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Point } from "./point.js";

export class Tip {
  public readonly corner: Point;
  public readonly radius: number;

  public constructor(corner: Point, radius: number) {
    this.corner = corner;
    this.radius = radius;
  }
}
