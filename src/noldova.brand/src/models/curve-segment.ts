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

export class CurveSegment extends Segment {
  private static readonly LENGTH_STEPS: number = 64;
  private static readonly PARAMETER_STEPS: number = 200;
  private static readonly SAME_POINT: number = 1e-6;
  public readonly control1: Point;
  public readonly control2: Point;

  public constructor(start: Point, control1: Point, control2: Point, end: Point) {
    super(start, end);
    this.control1 = control1;
    this.control2 = control2;
  }

  public get length(): number {
    let length = 0;
    let previous = this.start;
    for (let step = 1; step <= CurveSegment.LENGTH_STEPS; step++) {
      const point = this.at(step / CurveSegment.LENGTH_STEPS);
      length += point.minus(previous).length;
      previous = point;
    }

    return length;
  }

  public get startDirection(): Point {
    return CurveSegment.directionFrom(this.start, this.control1, this.control2, this.end);
  }

  public get endDirection(): Point {
    return CurveSegment.directionFrom(this.end, this.control2, this.control1, this.start).times(-1);
  }

  public at(share: number): Point {
    const rest = 1 - share;
    return this.start.times(rest ** 3)
      .plus(this.control1.times(3 * rest * rest * share))
      .plus(this.control2.times(3 * rest * share * share))
      .plus(this.end.times(share ** 3));
  }

  public directionAt(share: number): Point {
    const rest = 1 - share;
    const derivative = this.control1.minus(this.start).times(3 * rest * rest)
      .plus(this.control2.minus(this.control1).times(6 * rest * share))
      .plus(this.end.minus(this.control2).times(3 * share * share));
    if (derivative.length > CurveSegment.SAME_POINT)
      return derivative.unit();

    return share < 1 / 2 ? this.startDirection : this.endDirection;
  }

  public split(share: number): SplitSegment {
    const first = this.start.toward(this.control1, share);
    const between = this.control1.toward(this.control2, share);
    const last = this.control2.toward(this.end, share);
    const firstHalf = first.toward(between, share);
    const lastHalf = between.toward(last, share);
    const middle = firstHalf.toward(lastHalf, share);
    return new SplitSegment(new CurveSegment(this.start, first, firstHalf, middle), new CurveSegment(middle, lastHalf, last, this.end));
  }

  public shareAt(distance: number, fromEnd: boolean): number {
    const steps = CurveSegment.PARAMETER_STEPS;
    let travelled = 0;
    let previous = this.at(fromEnd ? 1 : 0);
    for (let step = 1; step <= steps; step++) {
      const share = fromEnd ? (steps - step) / steps : step / steps;
      const point = this.at(share);
      travelled += point.minus(previous).length;
      previous = point;
      if (travelled >= distance)
        return share;
    }

    return fromEnd ? 0 : 1;
  }

  public turnedOver(height: number): CurveSegment {
    const turn = (point: Point): Point => new Point(point.x, height - point.y);
    return new CurveSegment(turn(this.end), turn(this.control2), turn(this.control1), turn(this.start));
  }

  public pathCommand(place: (point: Point) => string): string {
    return Resources.formatCurve(place(this.control1), place(this.control2), place(this.end));
  }

  private static directionFrom(origin: Point, near: Point, far: Point, opposite: Point): Point {
    for (const point of [near, far]) {
      if (point.minus(origin).length > CurveSegment.SAME_POINT)
        return point.minus(origin).unit();
    }

    return opposite.minus(origin).unit();
  }
}
