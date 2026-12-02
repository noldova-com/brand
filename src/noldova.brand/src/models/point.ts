/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class Point {
  public readonly x: number;
  public readonly y: number;

  public constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  public get length(): number {
    return Math.hypot(this.x, this.y);
  }

  public plus(other: Point): Point {
    return new Point(this.x + other.x, this.y + other.y);
  }

  public minus(other: Point): Point {
    return new Point(this.x - other.x, this.y - other.y);
  }

  public times(factor: number): Point {
    return new Point(this.x * factor, this.y * factor);
  }

  public toward(other: Point, share: number): Point {
    return new Point(this.x + (other.x - this.x) * share, this.y + (other.y - this.y) * share);
  }

  public unit(): Point {
    return this.times(1 / this.length);
  }

  public cross(other: Point): number {
    return this.x * other.y - this.y * other.x;
  }

  public dot(other: Point): number {
    return this.x * other.x + this.y * other.y;
  }
}
