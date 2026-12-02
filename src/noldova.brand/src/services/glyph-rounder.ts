/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { Corner } from "../models/corner.js";
import { CurveSegment } from "../models/curve-segment.js";
import { Glyph } from "../models/glyph.js";
import { LineSegment } from "../models/line-segment.js";
import { Neighbours } from "../models/neighbours.js";
import { Point } from "../models/point.js";
import type { Segment } from "../models/segment.js";
import { Tip } from "../models/tip.js";

export class GlyphRounder {
  private static readonly CORNER_CHORD: number = 30;
  private static readonly DEGREE: number = Math.PI / 180;
  private static readonly HANDLE: number = 4 / 3;
  private static readonly PARALLEL: number = 1e-9;
  private static readonly SAME_POINT: number = 1e-6;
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
      for (const near of Neighbours.around(contour)) {
        const corner = GlyphRounder.cornerOf(near);
        if (!Object.isUndefined(corner)) {
          GlyphRounder.join(contour, near, corner);
          joined = true;
          break;
        }
      }
    }

    return contour;
  }

  private static cornerOf(near: Neighbours<Segment>): Point | undefined {
    if (!(near.item instanceof CurveSegment) || !(near.before instanceof LineSegment) || !(near.after instanceof LineSegment)
      || near.item.end.minus(near.item.start).length >= GlyphRounder.CORNER_CHORD)
      return undefined;

    return GlyphRounder.meeting(near.before.start, near.before.endDirection, near.after.end, near.after.startDirection);
  }

  private roundContour(source: readonly Segment[], counterClockwise: boolean): Segment[] {
    const contour = [...source];
    const tipRadii = this.roundTips(contour, counterClockwise);
    const corners = [...Neighbours.around(contour)].map(t => this.cornerAfter(t.item, t.after, counterClockwise, tipRadii.get(t.item.end)));
    const trimmed = [...Neighbours.around(corners)].map(t => {
      const shortened = t.item.distance > 0 ? t.item.segment.split(t.item.segment.shareAt(t.item.distance, true)).before : t.item.segment;
      return t.item.along(t.before.distance > 0 ? shortened.split(shortened.shareAt(t.before.distance, false)).after : shortened);
    });

    return [...Neighbours.around(trimmed)].flatMap(t => {
      if (t.item.distance <= 0)
        return [t.item.segment];

      const incoming = GlyphRounder.directionOf(t.item.segment, t.item.segment.endDirection, t.item.incoming);
      const outgoing = GlyphRounder.directionOf(t.after.segment, t.after.segment.startDirection, t.item.outgoing);
      return [t.item.segment, GlyphRounder.arc(t.item.segment.end, incoming, t.after.segment.start, outgoing)];
    });
  }

  private static directionOf(segment: Segment, direction: Point, corner: Point): Point {
    return segment.length > GlyphRounder.SAME_POINT ? direction : corner;
  }

  private static arc(start: Point, incoming: Point, end: Point, outgoing: Point): CurveSegment {
    const chord = end.minus(start);
    const atStart = Math.abs(GlyphRounder.turnOf(incoming, chord));
    const atEnd = Math.abs(GlyphRounder.turnOf(chord, outgoing));
    const turn = atStart + atEnd;
    const handle = GlyphRounder.HANDLE * Math.tan(turn / 4) / Math.tan(turn / 2) * chord.length / Math.sin(turn);
    return new CurveSegment(start, start.plus(incoming.times(handle * Math.sin(atEnd))), end.minus(outgoing.times(handle * Math.sin(atStart))), end);
  }

  private roundTips(contour: Segment[], counterClockwise: boolean): Map<Point, number> {
    const radii = new Map<Point, number>();
    let joined = true;
    while (joined) {
      joined = false;
      for (const near of Neighbours.around(contour)) {
        const tip = this.tipOf(near, counterClockwise);
        if (!Object.isUndefined(tip)) {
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
    if (!(before instanceof LineSegment) || !(edge instanceof LineSegment) || !(after instanceof LineSegment))
      return undefined;

    const incoming = before.endDirection;
    const along = edge.startDirection;
    const outgoing = after.startDirection;
    if (!GlyphRounder.isOuter(incoming.cross(along), counterClockwise) || !GlyphRounder.isOuter(along.cross(outgoing), counterClockwise)
      || edge.length > GlyphRounder.TIP_EDGE * this.outerRadius)
      return undefined;

    const corner = GlyphRounder.meeting(before.start, incoming, after.end, outgoing);
    const turn = Math.abs(GlyphRounder.turnOf(incoming, outgoing));
    if (Object.isUndefined(corner) || turn < GlyphRounder.TIP_TURN)
      return undefined;

    const outward = counterClockwise ? new Point(along.y, -along.x) : new Point(-along.y, along.x);
    const depth = corner.minus(edge.start).dot(outward);
    const radius = depth / (1 / Math.sin((Math.PI - turn) / 2) - 1);
    return depth > 0 && radius <= GlyphRounder.TIP_RADIUS * this.outerRadius ? new Tip(corner, radius) : undefined;
  }

  private cornerAfter(segment: Segment, next: Segment, counterClockwise: boolean, tipRadius: number | undefined): Corner {
    const incoming = segment.endDirection;
    const outgoing = next.startDirection;
    const turn = GlyphRounder.turnOf(incoming, outgoing);
    if (Math.abs(turn) < GlyphRounder.SMOOTH_TURN)
      return new Corner(segment, 0, incoming, outgoing);

    const radius = tipRadius ?? (GlyphRounder.isOuter(incoming.cross(outgoing), counterClockwise) ? this.outerRadius : this.innerRadius);
    const distance = Math.min(radius * Math.tan(Math.abs(turn) / 2), segment.length / 2, next.length / 2);
    return new Corner(segment, distance, incoming, outgoing);
  }

  private static join(contour: Segment[], near: Neighbours<Segment>, corner: Point): void {
    const count = contour.length;
    contour[(near.index + count - 1) % count] = new LineSegment(near.before.start, corner);
    contour[(near.index + 1) % count] = new LineSegment(corner, near.after.end);
    contour.splice(near.index, 1);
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
