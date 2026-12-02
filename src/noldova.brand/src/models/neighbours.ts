/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";

export class Neighbours<T> {
  public readonly index: number;
  public readonly before: T;
  public readonly item: T;
  public readonly after: T;

  public constructor(index: number, before: T, item: T, after: T) {
    this.index = index;
    this.before = before;
    this.item = item;
    this.after = after;
  }

  public static *around<T>(items: readonly T[]): Generator<Neighbours<T>> {
    let before: T | undefined;
    let item: T | undefined;
    let index = -2;
    for (const after of [...items.slice(-1), ...items, ...items.slice(0, 1)]) {
      if (!Object.isUndefined(before) && !Object.isUndefined(item))
        yield new Neighbours(index, before, item, after);

      before = item;
      item = after;
      index++;
    }
  }
}
