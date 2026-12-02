/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { Point } from "./point.js";
import type { SplitSegment } from "./split-segment.js";

export abstract class Segment {
  public readonly start: Point;
  public readonly end: Point;

  protected constructor(start: Point, end: Point) {
    this.start = start;
    this.end = end;
  }

  public abstract get length(): number;

  public abstract get startDirection(): Point;

  public abstract get endDirection(): Point;

  public abstract at(share: number): Point;

  public abstract directionAt(share: number): Point;

  public abstract split(share: number): SplitSegment;

  public abstract shareAt(distance: number, fromEnd: boolean): number;

  public abstract turnedOver(height: number): Segment;

  public abstract pathCommand(place: (point: Point) => string): string;
}
