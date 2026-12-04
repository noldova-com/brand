/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { BrandException } from "../exceptions/brand.exception.js";
import { Resources } from "../resources.js";
import { CurveSegment } from "./curve-segment.js";
import { Point } from "./point.js";

export class GlyphBounds {
  private static readonly ATTRIBUTE: RegExp = /([a-zA-Z][\w:-]*)="([^"]*)"/gu;
  private static readonly CIRCLE: string = "circle";
  private static readonly CLOSE: string = "Z";
  private static readonly CURVE: string = "C";
  private static readonly DIGITS: number = 6;
  private static readonly ELLIPSE: string = "ellipse";
  private static readonly GROUP: string = "g";
  private static readonly HALF_TURN: number = 180;
  private static readonly HORIZONTAL: string = "H";
  private static readonly INHERITED: readonly string[] = ["stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"];
  private static readonly LETTER: RegExp = /^[a-zA-Z]$/u;
  private static readonly LINE: string = "L";
  private static readonly MOVE: string = "M";
  private static readonly PATH: string = "path";
  private static readonly PATH_TOKEN: RegExp = /[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/gu;
  private static readonly RECT: string = "rect";
  private static readonly ROTATE: string = "rotate";
  private static readonly ROUND: string = "round";
  private static readonly SEPARATOR: RegExp = /[\s,]+/u;
  private static readonly TAG: RegExp = /<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/gu;
  private static readonly TRANSFORM: RegExp = /\s*(translate|rotate)\(([^)]*)\)\s*/uy;
  private static readonly VERTICAL: string = "V";

  public readonly bottom: number;
  public readonly left: number;
  public readonly right: number;
  public readonly top: number;

  private constructor(left: number, top: number, right: number, bottom: number) {
    this.bottom = bottom;
    this.left = left;
    this.right = right;
    this.top = top;
  }

  public get viewBox(): string {
    const left = Math.floor(GlyphBounds.snap(this.left));
    const top = Math.floor(GlyphBounds.snap(this.top));

    return Resources.formatViewBox(left, top, Math.ceil(GlyphBounds.snap(this.right)) - left, Math.ceil(GlyphBounds.snap(this.bottom)) - top);
  }

  public static measure(glyph: string, subject: string): GlyphBounds {
    let left = Number.POSITIVE_INFINITY;
    let top = Number.POSITIVE_INFINITY;
    let right = Number.NEGATIVE_INFINITY;
    let bottom = Number.NEGATIVE_INFINITY;
    const reach = (point: Point, radius: number): void => {
      left = Math.min(left, point.x - radius);
      top = Math.min(top, point.y - radius);
      right = Math.max(right, point.x + radius);
      bottom = Math.max(bottom, point.y + radius);
    };

    const outer: ReadonlyMap<string, string>[] = [];
    let inherited: ReadonlyMap<string, string> = new Map<string, string>();
    const enter = (attributes: ReadonlyMap<string, string>): void => {
      outer.push(inherited);
      inherited = new Map([...attributes].filter(t => GlyphBounds.INHERITED.includes(t[0])));
    };

    for (const [, closing = String.empty, name = String.empty, text = String.empty, selfClosing = String.empty] of glyph.matchAll(GlyphBounds.TAG)) {
      if (closing === Resources.slash) {
        const parent = outer.pop();
        if (Object.isUndefined(parent))
          throw new BrandException(Resources.formatUnopenedTag(subject, Resources.formatTag(name)));

        inherited = parent;
        continue;
      }

      const shape = Resources.formatTag(name);
      const unread = text.replaceAll(GlyphBounds.ATTRIBUTE, String.empty).trim();
      if (unread !== String.empty)
        throw new BrandException(Resources.formatUnreadAttributes(subject, shape, unread));

      const own = new Map([...text.matchAll(GlyphBounds.ATTRIBUTE)].map(([, key = String.empty, value = String.empty]) => [key, value]));
      const attributes = new Map([...inherited, ...own]);
      if (name === GlyphBounds.GROUP) {
        const transform = own.get("transform");
        if (!Object.isUndefined(transform))
          throw new BrandException(Resources.formatUnmeasuredTransform(subject, shape, transform));

        if (selfClosing !== Resources.slash)
          enter(attributes);

        continue;
      }

      const read = (attribute: string, fallback: number | null): number => {
        const value = attributes.get(attribute);
        if (Object.isUndefined(value) && !Object.isNull(fallback))
          return fallback;

        const found = Number(value ?? String.empty);
        if (Object.isUndefined(value) || String.isNullOrWhitespace(value) || Number.isNaN(found))
          throw new BrandException(Resources.formatNotANumber(subject, shape, attribute, value ?? String.empty));

        return found;
      };

      const half = (attributes.get("stroke") ?? Resources.noColour) === Resources.noColour ? 0 : read("stroke-width", 1) / 2;
      if (half > 0 && (attributes.get("stroke-linecap") !== GlyphBounds.ROUND || attributes.get("stroke-linejoin") !== GlyphBounds.ROUND))
        throw new BrandException(Resources.formatSquareStroke(subject, shape));

      const place = GlyphBounds.transformOf(own.get("transform"), subject, shape, name !== GlyphBounds.ELLIPSE);
      switch (name) {
        case GlyphBounds.CIRCLE:
          reach(place(new Point(read("cx", 0), read("cy", 0))), read("r", null) + half);
          break;
        case GlyphBounds.ELLIPSE: {
          const centre = place(new Point(read("cx", 0), read("cy", 0)));
          reach(centre.plus(new Point(read("rx", null) + half, 0)), 0);
          reach(centre.minus(new Point(read("rx", null) + half, 0)), 0);
          reach(centre.plus(new Point(0, read("ry", null) + half)), 0);
          reach(centre.minus(new Point(0, read("ry", null) + half)), 0);
          break;
        }
        case GlyphBounds.RECT: {
          const x = read("x", 0);
          const y = read("y", 0);
          const width = read("width", null);
          const height = read("height", null);
          const rx = read("rx", read("ry", 0));
          const radius = Math.min(rx, read("ry", rx), width / 2, height / 2);
          for (const corner of [new Point(x + radius, y + radius), new Point(x + width - radius, y + radius), new Point(x + radius, y + height - radius), new Point(x + width - radius, y + height - radius)])
            reach(place(corner), radius + half);

          break;
        }
        case GlyphBounds.PATH:
          for (const point of GlyphBounds.pathPoints(attributes.get("d") ?? String.empty, subject, shape, place))
            reach(point, half);

          break;
        default:
          throw new BrandException(Resources.formatUnmeasuredShape(subject, shape));
      }

      if (selfClosing !== Resources.slash)
        enter(attributes);
    }

    if (left === Number.POSITIVE_INFINITY)
      throw new BrandException(Resources.formatEmptyGlyph(subject));

    return new GlyphBounds(left, top, right, bottom);
  }

  private static snap(value: number): number {
    return Number(value.toFixed(GlyphBounds.DIGITS));
  }

  private static transformOf(value: string | undefined, subject: string, shape: string, rotates: boolean): (point: Point) => Point {
    const steps: ((point: Point) => Point)[] = [];
    let at = 0;
    while (!Object.isUndefined(value) && at < value.length) {
      GlyphBounds.TRANSFORM.lastIndex = at;
      const found = GlyphBounds.TRANSFORM.exec(value);
      const kind = found?.[1] ?? String.empty;
      const numbers = (found?.[2] ?? String.empty).trim().split(GlyphBounds.SEPARATOR).map(Number);
      const isRotation = kind === GlyphBounds.ROTATE;
      if (Object.isNull(found) || numbers.some(t => Number.isNaN(t)) || (isRotation ? !rotates || numbers.length !== 1 : numbers.length > 2))
        throw new BrandException(Resources.formatUnmeasuredTransform(subject, shape, value));

      const [first = 0, second = 0] = numbers;
      const radians = first * Math.PI / GlyphBounds.HALF_TURN;
      steps.push(isRotation
        ? (point: Point) => new Point(point.x * Math.cos(radians) - point.y * Math.sin(radians), point.x * Math.sin(radians) + point.y * Math.cos(radians))
        : (point: Point) => point.plus(new Point(first, second)));
      at = GlyphBounds.TRANSFORM.lastIndex;
    }

    return (point: Point) => steps.reduceRight((placed, step) => step(placed), point);
  }

  private static pathPoints(data: string, subject: string, shape: string, place: (point: Point) => Point): Point[] {
    const tokens = data.match(GlyphBounds.PATH_TOKEN) ?? [];
    const points: Point[] = [];
    let command = String.empty;
    let current = new Point(0, 0);
    let start = current;
    let index = 0;
    const next = (): number => {
      const token = tokens[index] ?? String.empty;
      index++;
      if (GlyphBounds.LETTER.test(token) || String.isNullOrWhitespace(token))
        throw new BrandException(Resources.formatNotANumber(subject, shape, "d", data));

      return Number(token);
    };

    for (let token = tokens[index]; !Object.isUndefined(token); token = tokens[index]) {
      if (GlyphBounds.LETTER.test(token)) {
        index++;
        command = token;
        if (command.toUpperCase() === GlyphBounds.CLOSE) {
          current = start;
          command = String.empty;
          continue;
        }

        if (![GlyphBounds.MOVE, GlyphBounds.LINE, GlyphBounds.HORIZONTAL, GlyphBounds.VERTICAL, GlyphBounds.CURVE].includes(command.toUpperCase()))
          throw new BrandException(Resources.formatUnmeasuredCommand(subject, command));
      }
      else if (command === String.empty)
        throw new BrandException(Resources.formatUnmeasuredCommand(subject, token));

      const relative = command !== command.toUpperCase();
      const base = relative ? current : new Point(0, 0);
      switch (command.toUpperCase()) {
        case GlyphBounds.MOVE:
          current = base.plus(new Point(next(), next()));
          start = current;
          command = relative ? GlyphBounds.LINE.toLowerCase() : GlyphBounds.LINE;
          points.push(place(current));
          break;
        case GlyphBounds.LINE:
          current = base.plus(new Point(next(), next()));
          points.push(place(current));
          break;
        case GlyphBounds.HORIZONTAL:
          current = new Point(base.x + next(), current.y);
          points.push(place(current));
          break;
        case GlyphBounds.VERTICAL:
          current = new Point(current.x, base.y + next());
          points.push(place(current));
          break;
        default: {
          const control1 = base.plus(new Point(next(), next()));
          const control2 = base.plus(new Point(next(), next()));
          const end = base.plus(new Point(next(), next()));
          points.push(...GlyphBounds.curveReach(new CurveSegment(place(current), place(control1), place(control2), place(end))));
          current = end;
        }
      }
    }

    return points;
  }

  private static curveReach(curve: CurveSegment): Point[] {
    const shares = [1];
    for (const axis of [(point: Point) => point.x, (point: Point) => point.y]) {
      const start = axis(curve.start);
      const control1 = axis(curve.control1);
      const control2 = axis(curve.control2);
      const a = 3 * (axis(curve.end) - 3 * control2 + 3 * control1 - start);
      const b = 6 * (start - 2 * control1 + control2);
      const c = 3 * (control1 - start);
      const roots = a === 0 ? (b === 0 ? [] : [-c / b]) : GlyphBounds.quadraticRoots(a, b, c);
      shares.push(...roots.filter(t => t > 0 && t < 1));
    }

    return shares.map(t => curve.at(t));
  }

  private static quadraticRoots(a: number, b: number, c: number): number[] {
    const discriminant = b * b - 4 * a * c;
    if (discriminant < 0)
      return [];

    const root = Math.sqrt(discriminant);

    return [(-b + root) / (2 * a), (-b - root) / (2 * a)];
  }
}
