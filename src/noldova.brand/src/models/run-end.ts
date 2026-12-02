/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Point } from "./point.js";

export class RunEnd {
  public readonly point: Point;
  public readonly direction: Point;

  public constructor(point: Point, direction: Point) {
    this.point = point;
    this.direction = direction;
  }
}
