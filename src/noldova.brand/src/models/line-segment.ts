/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Resources } from "../resources.js";
import { Point } from "./point.js";
import { Segment } from "./segment.js";
import { SplitSegment } from "./split-segment.js";

export class LineSegment extends Segment {
  public constructor(start: Point, end: Point) {
    super(start, end);
  }

  public get length(): number {
    return this.end.minus(this.start).length;
  }

  public get startDirection(): Point {
    return this.end.minus(this.start).unit();
  }

  public get endDirection(): Point {
    return this.startDirection;
  }

  public at(share: number): Point {
    return this.start.toward(this.end, share);
  }

  public directionAt(_share: number): Point {
    return this.startDirection;
  }

  public split(share: number): SplitSegment {
    const middle = this.at(share);
    return new SplitSegment(new LineSegment(this.start, middle), new LineSegment(middle, this.end));
  }

  public shareAt(distance: number, fromEnd: boolean): number {
    return fromEnd ? 1 - distance / this.length : distance / this.length;
  }

  public turnedOver(height: number): LineSegment {
    return new LineSegment(new Point(this.end.x, height - this.end.y), new Point(this.start.x, height - this.start.y));
  }

  public pathCommand(place: (point: Point) => string): string {
    return Resources.formatLine(place(this.end));
  }
}
