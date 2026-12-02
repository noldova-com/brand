/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { SegmentKind } from "../enums/segment-kind.js";
import { Point } from "./point.js";

export class Segment {
  private static readonly LENGTH_STEPS: number = 64;
  private static readonly PARAMETER_STEPS: number = 200;
  private static readonly SAME_POINT: number = 1e-6;
  public readonly kind: SegmentKind;
  public readonly start: Point;
  public readonly control1: Point;
  public readonly control2: Point;
  public readonly end: Point;

  private constructor(kind: SegmentKind, start: Point, control1: Point, control2: Point, end: Point) {
    this.kind = kind;
    this.start = start;
    this.control1 = control1;
    this.control2 = control2;
    this.end = end;
  }

  public static line(start: Point, end: Point): Segment {
    return new Segment(SegmentKind.Line, start, start, end, end);
  }

  public static curve(start: Point, control1: Point, control2: Point, end: Point): Segment {
    return new Segment(SegmentKind.Curve, start, control1, control2, end);
  }

  public get length(): number {
    if (this.kind === SegmentKind.Line)
      return this.end.minus(this.start).length;

    let length = 0;
    let previous = this.start;
    for (let step = 1; step <= Segment.LENGTH_STEPS; step++) {
      const point = this.at(step / Segment.LENGTH_STEPS);
      length += point.minus(previous).length;
      previous = point;
    }

    return length;
  }

  public get startDirection(): Point {
    return Segment.directionFrom(this.start, this.control1, this.control2, this.end);
  }

  public get endDirection(): Point {
    return Segment.directionFrom(this.end, this.control2, this.control1, this.start).times(-1);
  }

  public at(share: number): Point {
    if (this.kind === SegmentKind.Line)
      return this.start.toward(this.end, share);

    const rest = 1 - share;
    return this.start.times(rest ** 3)
      .plus(this.control1.times(3 * rest * rest * share))
      .plus(this.control2.times(3 * rest * share * share))
      .plus(this.end.times(share ** 3));
  }

  public split(share: number): readonly [Segment, Segment] {
    if (this.kind === SegmentKind.Line) {
      const middle = this.start.toward(this.end, share);
      return [Segment.line(this.start, middle), Segment.line(middle, this.end)];
    }

    const first = this.start.toward(this.control1, share);
    const between = this.control1.toward(this.control2, share);
    const last = this.control2.toward(this.end, share);
    const firstHalf = first.toward(between, share);
    const lastHalf = between.toward(last, share);
    const middle = firstHalf.toward(lastHalf, share);
    return [Segment.curve(this.start, first, firstHalf, middle), Segment.curve(middle, lastHalf, last, this.end)];
  }

  public shareAt(distance: number, fromEnd: boolean): number {
    if (this.kind === SegmentKind.Line)
      return fromEnd ? 1 - distance / this.length : distance / this.length;

    const steps = Segment.PARAMETER_STEPS;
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

  private static directionFrom(origin: Point, near: Point, far: Point, opposite: Point): Point {
    for (const point of [near, far]) {
      if (point.minus(origin).length > Segment.SAME_POINT)
        return point.minus(origin).unit();
    }

    return opposite.minus(origin).unit();
  }
}
