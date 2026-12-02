/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class WordmarkLetter {
  public readonly letter: string;
  public readonly gap: number;

  public constructor(letter: string, gap: number) {
    this.letter = letter;
    this.gap = gap;
  }
}
