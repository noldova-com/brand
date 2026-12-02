/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { SegmentKind } from "../enums/segment-kind.js";
import { Glyph } from "../models/glyph.js";
import { Point } from "../models/point.js";
import { Segment } from "../models/segment.js";

interface Neighbours<T> {
  readonly index: number;
  readonly before: T;
  readonly item: T;
  readonly after: T;
}

interface Corner {
  readonly segment: Segment;
  readonly distance: number;
  readonly turn: number;
  readonly incoming: Point;
  readonly outgoing: Point;
}

interface Tip {
  readonly corner: Point;
  readonly radius: number;
}

export class GlyphRounder {
  private static readonly CORNER_CHORD: number = 30;
  private static readonly DEGREE: number = Math.PI / 180;
  private static readonly HANDLE: number = 4 / 3;
  private static readonly PARALLEL: number = 1e-9;
  private static readonly SMOOTH_TURN: number = 20 * GlyphRounder.DEGREE;
  private static readonly TIP_EDGE: number = 3;
  private static readonly TIP_RADIUS: number = 2;
  private static readonly TIP_TURN: number = 100 * GlyphRounder.DEGREE;
  public readonly outerRadius: number;
  public readonly innerRadius: number;

  public constructor(outerRadius: number, innerRadius: number) {
    this.outerRadius = outerRadius;
    this.innerRadius = innerRadius;
  }

  public round(glyph: Glyph): Glyph {
    const contours = glyph.contours.map(t => GlyphRounder.collapseCorners([...t]));
    const orientation = contours.map(t => Glyph.areaOf(t)).reduce((largest, area) => Math.abs(area) > Math.abs(largest) ? area : largest, 0);
    return new Glyph(contours.map(t => this.roundContour(t, orientation > 0)));
  }

  private static collapseCorners(contour: Segment[]): Segment[] {
    let joined = true;
    while (joined) {
      joined = false;
      for (const near of GlyphRounder.neighbours(contour)) {
        const corner = GlyphRounder.cornerOf(near);
        if (corner !== undefined) {
          GlyphRounder.join(contour, near, corner);
          joined = true;
          break;
        }
      }
    }

    return contour;
  }

  private static cornerOf(near: Neighbours<Segment>): Point | undefined {
    if (near.item.kind !== SegmentKind.Curve || near.before.kind !== SegmentKind.Line || near.after.kind !== SegmentKind.Line
      || near.item.end.minus(near.item.start).length >= GlyphRounder.CORNER_CHORD)
      return undefined;

    return GlyphRounder.meeting(near.before.start, near.before.endDirection, near.after.end, near.after.startDirection);
  }

  private roundContour(source: readonly Segment[], counterClockwise: boolean): Segment[] {
    const contour = [...source];
    const tipRadii = this.roundTips(contour, counterClockwise);
    const corners = [...GlyphRounder.neighbours(contour)].map(t => this.cornerAfter(t.item, t.after, counterClockwise, tipRadii.get(t.item.end)));
    const trimmed = [...GlyphRounder.neighbours(corners)].map(t => {
      const shortened = t.item.distance > 0 ? t.item.segment.split(t.item.segment.shareAt(t.item.distance, true))[0] : t.item.segment;
      return { ...t.item, segment: t.before.distance > 0 ? shortened.split(shortened.shareAt(t.before.distance, false))[1] : shortened };
    });

    return [...GlyphRounder.neighbours(trimmed)].flatMap(t => {
      if (t.item.distance <= 0)
        return [t.item.segment];

      const start = t.item.segment.end;
      const end = t.after.segment.start;
      const radius = t.item.distance / Math.tan(t.item.turn / 2);
      const handle = GlyphRounder.HANDLE * Math.tan(t.item.turn / 4) * radius;
      return [t.item.segment, Segment.curve(start, start.plus(t.item.incoming.times(handle)), end.minus(t.item.outgoing.times(handle)), end)];
    });
  }

  private roundTips(contour: Segment[], counterClockwise: boolean): Map<Point, number> {
    const radii = new Map<Point, number>();
    let joined = true;
    while (joined) {
      joined = false;
      for (const near of GlyphRounder.neighbours(contour)) {
        const tip = this.tipOf(near, counterClockwise);
        if (tip !== undefined) {
          GlyphRounder.join(contour, near, tip.corner);
          radii.set(tip.corner, tip.radius);
          joined = true;
          break;
        }
      }
    }

    return radii;
  }

  private tipOf(near: Neighbours<Segment>, counterClockwise: boolean): Tip | undefined {
    const { before, item: edge, after } = near;
    if (before.kind !== SegmentKind.Line || edge.kind !== SegmentKind.Line || after.kind !== SegmentKind.Line)
      return undefined;

    const incoming = before.endDirection;
    const along = edge.startDirection;
    const outgoing = after.startDirection;
    if (!GlyphRounder.isOuter(incoming.cross(along), counterClockwise) || !GlyphRounder.isOuter(along.cross(outgoing), counterClockwise)
      || edge.length > GlyphRounder.TIP_EDGE * this.outerRadius)
      return undefined;

    const corner = GlyphRounder.meeting(before.start, incoming, after.end, outgoing);
    const turn = Math.abs(GlyphRounder.turnOf(incoming, outgoing));
    if (corner === undefined || turn < GlyphRounder.TIP_TURN)
      return undefined;

    const outward = counterClockwise ? new Point(along.y, -along.x) : new Point(-along.y, along.x);
    const depth = corner.minus(edge.start).dot(outward);
    const radius = depth / (1 / Math.sin((Math.PI - turn) / 2) - 1);
    return depth > 0 && radius <= GlyphRounder.TIP_RADIUS * this.outerRadius ? { corner, radius } : undefined;
  }

  private cornerAfter(segment: Segment, next: Segment, counterClockwise: boolean, tipRadius: number | undefined): Corner {
    const incoming = segment.endDirection;
    const outgoing = next.startDirection;
    const turn = GlyphRounder.turnOf(incoming, outgoing);
    if (Math.abs(turn) < GlyphRounder.SMOOTH_TURN)
      return { segment, distance: 0, turn: 0, incoming, outgoing };

    const radius = tipRadius ?? (GlyphRounder.isOuter(incoming.cross(outgoing), counterClockwise) ? this.outerRadius : this.innerRadius);
    const distance = Math.min(radius * Math.tan(Math.abs(turn) / 2), segment.length / 2, next.length / 2);
    return { segment, distance, turn: Math.abs(turn), incoming, outgoing };
  }

  private static join(contour: Segment[], near: Neighbours<Segment>, corner: Point): void {
    const count = contour.length;
    contour[(near.index + count - 1) % count] = Segment.line(near.before.start, corner);
    contour[(near.index + 1) % count] = Segment.line(corner, near.after.end);
    contour.splice(near.index, 1);
  }

  private static *neighbours<T>(items: readonly T[]): Generator<Neighbours<T>> {
    let before: T | undefined;
    let item: T | undefined;
    let index = -2;
    for (const after of [...items.slice(-1), ...items, ...items.slice(0, 1)]) {
      if (before !== undefined && item !== undefined)
        yield { index, before, item, after };

      before = item;
      item = after;
      index++;
    }
  }

  private static meeting(point: Point, direction: Point, other: Point, otherDirection: Point): Point | undefined {
    const denominator = direction.cross(otherDirection);
    if (Math.abs(denominator) < GlyphRounder.PARALLEL)
      return undefined;

    return point.plus(direction.times(other.minus(point).cross(otherDirection) / denominator));
  }

  private static turnOf(incoming: Point, outgoing: Point): number {
    return Math.atan2(incoming.cross(outgoing), incoming.dot(outgoing));
  }

  private static isOuter(cross: number, counterClockwise: boolean): boolean {
    return cross > 0 === counterClockwise;
  }
}
