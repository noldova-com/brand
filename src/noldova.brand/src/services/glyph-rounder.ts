/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { ContourRun } from "../models/contour-run.js";
import { Corner } from "../models/corner.js";
import { CurveSegment } from "../models/curve-segment.js";
import { Glyph } from "../models/glyph.js";
import { LineSegment } from "../models/line-segment.js";
import { Neighbours } from "../models/neighbours.js";
import { Point } from "../models/point.js";
import { RoundedRun } from "../models/rounded-run.js";
import type { RunEnd } from "../models/run-end.js";
import type { Segment } from "../models/segment.js";
import { StraightEdge } from "../models/straight-edge.js";
import { Tip } from "../models/tip.js";

export class GlyphRounder {
  private static readonly CORNER_CHORD: number = 30;
  private static readonly DEGREE: number = Math.PI / 180;
  private static readonly FIT_STEPS: number = 10;
  private static readonly HANDLE: number = 4 / 3;
  private static readonly LONE_CORNER_SHARE: number = 4;
  private static readonly PARALLEL: number = 1e-9;
  private static readonly QUARTER_TURN: number = Math.PI / 2;
  private static readonly SMOOTH_TURN: number = 20 * GlyphRounder.DEGREE;
  private static readonly SOLVE_STEPS: number = 40;
  private static readonly STRAIGHT_BOW_SHARE: number = 0.03;
  private static readonly STRAIGHT_SAMPLES: number = 8;
  private static readonly TIP_EDGE: number = 3;
  private static readonly TIP_LARGEST_TURN: number = 160 * GlyphRounder.DEGREE;
  private static readonly TIP_RADIUS: number = 2;
  private static readonly TIP_TURN: number = 100 * GlyphRounder.DEGREE;
  public readonly outerRadius: number;
  public readonly innerRadius: number;

  public constructor(outerRadius: number, innerRadius: number) {
    this.outerRadius = outerRadius;
    this.innerRadius = innerRadius;
  }

  public round(glyph: Glyph): Glyph {
    const collapsed = new Glyph(glyph.contours.map(t => GlyphRounder.collapseCorners([...t])));
    return new Glyph(collapsed.contours.map(t => this.roundContour(t, collapsed.fillsLeftOf(t))));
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
    const contour = GlyphRounder.straightenCounterTips(source, counterClockwise);
    const tipRadii = this.roundTips(contour, counterClockwise);
    const corners = [...Neighbours.around(contour)].map(t => this.cornerAfter(t.item, t.after, counterClockwise, tipRadii.get(t.item.end)));
    if (corners.every(t => Object.isUndefined(t)))
      return contour;

    const first = Object.isUndefined(corners.at(-1)) ? corners.findIndex(t => !Object.isUndefined(t)) + 1 : 0;

    const segments = [...contour.slice(first), ...contour.slice(0, first)];
    const ends = [...corners.slice(first), ...corners.slice(0, first)];
    const runs: ContourRun[] = [];
    let leading: Segment[] = [];
    segments.forEach((segment, index) => {
      const corner = ends[index];
      if (Object.isUndefined(corner)) {
        leading.push(segment);
        return;
      }

      runs.push(new ContourRun(leading, segment, corner));
      leading = [];
    });

    const rounded = [...Neighbours.around(runs)].map(t => GlyphRounder.cornerCuts(t.item, t.after));
    return [...Neighbours.around(rounded)].flatMap(t => [
      ...t.item.run.trimmed(t.before.cutAfter, t.item.cutBefore),
      GlyphRounder.arc(t.item.run.endAt(t.item.cutBefore), t.after.run.startAt(t.item.cutAfter))]);
  }

  private static cornerCuts(run: ContourRun, next: ContourRun): RoundedRun {
    const corner = run.corner;
    if (!corner.inner) {
      const cut = Math.min(corner.reach, run.last.length / 2, next.first.length / 2);
      return new RoundedRun(run, cut, cut);
    }

    const limit = run === next ? run.length / GlyphRounder.LONE_CORNER_SHARE : Math.min(run.length / 2, next.length / 2);
    const overshoot = (cut: number): number =>
      cut - corner.radius * Math.tan(Math.abs(GlyphRounder.turnOf(run.endAt(cut).direction, next.startAt(cut).direction)) / 2);
    let low = 0;
    let high = limit;
    if (overshoot(limit) <= 0)
      low = limit;

    for (let step = 0; step < GlyphRounder.SOLVE_STEPS && low < high; step++) {
      const middle = (low + high) / 2;
      if (overshoot(middle) < 0)
        low = middle;
      else
        high = middle;
    }

    let cutBefore = (low + high) / 2;
    let cutAfter = cutBefore;
    for (let step = 0; step < GlyphRounder.FIT_STEPS; step++) {
      const before = run.endAt(cutBefore);
      const after = next.startAt(cutAfter);
      const determinant = before.direction.cross(after.direction);
      const side = Math.sign(determinant);
      const gap = GlyphRounder.centreFrom(after, side, corner.radius).minus(GlyphRounder.centreFrom(before, side, corner.radius));
      cutBefore = Math.min(Math.max(cutBefore - gap.cross(after.direction) / determinant, 0), limit);
      cutAfter = Math.min(Math.max(cutAfter - before.direction.cross(gap) / determinant, 0), limit);
    }

    return new RoundedRun(run, cutBefore, cutAfter);
  }

  private static centreFrom(end: RunEnd, side: number, radius: number): Point {
    return end.point.plus(new Point(-end.direction.y * side, end.direction.x * side).times(radius));
  }

  private static arc(start: RunEnd, end: RunEnd): CurveSegment {
    const chord = end.point.minus(start.point);
    const atStart = Math.abs(GlyphRounder.turnOf(start.direction, chord));
    const atEnd = Math.abs(GlyphRounder.turnOf(chord, end.direction));
    const turn = atStart + atEnd;
    const handle = GlyphRounder.HANDLE * Math.tan(turn / 4) / Math.tan(turn / 2) * chord.length / Math.sin(turn);
    return new CurveSegment(
      start.point, start.point.plus(start.direction.times(handle * Math.sin(atEnd))), end.point.minus(end.direction.times(handle * Math.sin(atStart))), end.point);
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
    if (Object.isUndefined(corner) || turn < GlyphRounder.TIP_TURN || turn > GlyphRounder.TIP_LARGEST_TURN)
      return undefined;

    const outward = counterClockwise ? new Point(along.y, -along.x) : new Point(-along.y, along.x);
    const depth = corner.minus(edge.start).dot(outward);
    const radius = depth / (1 / Math.sin((Math.PI - turn) / 2) - 1);
    return depth > 0 && radius <= GlyphRounder.TIP_RADIUS * this.outerRadius ? new Tip(corner, radius) : undefined;
  }

  private cornerAfter(segment: Segment, next: Segment, counterClockwise: boolean, tipRadius: number | undefined): Corner | undefined {
    const incoming = segment.endDirection;
    const outgoing = next.startDirection;
    const turn = Math.abs(GlyphRounder.turnOf(incoming, outgoing));
    if (turn < GlyphRounder.SMOOTH_TURN)
      return undefined;

    const inner = !GlyphRounder.isOuter(incoming.cross(outgoing), counterClockwise);
    if (inner && turn > GlyphRounder.QUARTER_TURN)
      return undefined;

    return new Corner(turn, tipRadius ?? (inner ? this.innerRadius : this.outerRadius), inner);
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

  private static straightenCounterTips(source: readonly Segment[], counterClockwise: boolean): Segment[] {
    const count = source.length;
    const turns = [...Neighbours.around(source)].map(t => GlyphRounder.turnOf(t.item.endDirection, t.after.startDirection));
    const isCorner = (joint: number): boolean => turns.some((turn, index) => index === (joint + count) % count && Math.abs(turn) >= GlyphRounder.SMOOTH_TURN);
    const isTip = (joint: number): boolean => turns.some((turn, index) =>
      index === (joint + count) % count && Math.abs(turn) > GlyphRounder.QUARTER_TURN && !GlyphRounder.isOuter(turn, counterClockwise));
    const lines = new Map<number, LineSegment>();
    const dropped = new Set<number>();
    turns.forEach((_, tip) => {
      if (!isTip(tip))
        return;

      let start = tip;
      while (!isCorner(start - 1))
        start = (start - 1 + count) % count;
      let end = (tip + 1) % count;
      while (!isCorner(end))
        end = (end + 1) % count;
      const into = isTip(start - 1) ? undefined : GlyphRounder.straightEdge(GlyphRounder.cyclicRun(source, start, tip));
      const onward = isTip(end) ? undefined : GlyphRounder.straightEdge(GlyphRounder.cyclicRun(source, (tip + 1) % count, end));
      const meets = Object.isUndefined(into) || Object.isUndefined(onward) ? undefined : GlyphRounder.crossing(into, onward);
      if (!Object.isUndefined(into))
        GlyphRounder.replaceRun(source, start, tip, new LineSegment(into.start, meets ?? into.end), lines, dropped);
      if (!Object.isUndefined(onward))
        GlyphRounder.replaceRun(source, (tip + 1) % count, end, new LineSegment(meets ?? onward.start, onward.end), lines, dropped);
    });

    return source.flatMap((segment, index) => {
      const line = lines.get(index);
      if (!Object.isUndefined(line))
        return [line];

      return dropped.has(index) ? [] : [segment];
    });
  }

  private static crossing(into: StraightEdge, onward: StraightEdge): Point | undefined {
    const offAxis = (edge: StraightEdge): number => Math.min(Math.abs(edge.direction.x), Math.abs(edge.direction.y));
    if (offAxis(into) <= offAxis(onward))
      return GlyphRounder.meeting(into.start, into.direction, onward.end, onward.direction);

    return GlyphRounder.meeting(onward.end, onward.direction, into.start, into.direction);
  }

  private static cyclicRun(source: readonly Segment[], from: number, to: number): Segment[] {
    const span = (to - from + source.length) % source.length;
    return Array.from({ length: span + 1 }, (_, step) => source.at((from + step) % source.length)).filter(t => !Object.isUndefined(t));
  }

  private static straightEdge(run: readonly Segment[]): StraightEdge | undefined {
    const first = run.at(0);
    const last = run.at(-1);
    if (Object.isUndefined(first) || Object.isUndefined(last) || !run.some(t => t instanceof CurveSegment))
      return undefined;

    const along = last.end.minus(first.start).unit();
    const shares = Array.from({ length: GlyphRounder.STRAIGHT_SAMPLES + 1 }, (_, step) => step / GlyphRounder.STRAIGHT_SAMPLES);
    const bow = run.reduce((largest, segment) =>
      shares.reduce((most, share) => Math.max(most, Math.abs(along.cross(segment.at(share).minus(first.start)))), largest), 0);
    if (bow > GlyphRounder.STRAIGHT_BOW_SHARE * last.end.minus(first.start).length)
      return undefined;

    const longest = run.filter(t => t instanceof LineSegment).reduce((best, line) => line.length > best.length ? line : best, new LineSegment(first.start, first.start.plus(along)));
    return new StraightEdge(first.start, last.end, longest.startDirection);
  }

  private static replaceRun(source: readonly Segment[], from: number, to: number, line: LineSegment, lines: Map<number, LineSegment>, dropped: Set<number>): void {
    const span = (to - from + source.length) % source.length;
    lines.set(from, line);
    source.forEach((_, index) => {
      const offset = (index - from + source.length) % source.length;
      if (offset > 0 && offset <= span)
        dropped.add(index);
    });
  }

  private static turnOf(incoming: Point, outgoing: Point): number {
    return Math.atan2(incoming.cross(outgoing), incoming.dot(outgoing));
  }

  private static isOuter(cross: number, counterClockwise: boolean): boolean {
    return cross > 0 === counterClockwise;
  }
}
