/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Point } from "@noldova/brand";

export class InnerBend {
  public readonly point: Point;
  public readonly radius: number;

  public constructor(point: Point, radius: number) {
    this.point = point;
    this.radius = radius;
  }
}
