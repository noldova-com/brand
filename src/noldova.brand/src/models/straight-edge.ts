/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Point } from "./point.js";

export class StraightEdge {
  public readonly start: Point;
  public readonly end: Point;
  public readonly direction: Point;

  public constructor(start: Point, end: Point, direction: Point) {
    this.start = start;
    this.end = end;
    this.direction = direction;
  }
}
