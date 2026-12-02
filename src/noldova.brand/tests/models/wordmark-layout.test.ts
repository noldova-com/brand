/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { WordmarkLayout, WordmarkLetter } from "@noldova/brand";

@TestClass
export class WordmarkLayoutTests {
  @TestMethod
  public keepsItsLettersGapsViewBoxAndBaseline(): void {
    const letters = [new WordmarkLetter("N", 0), new WordmarkLetter("O", 33.463)];

    const layout = new WordmarkLayout(letters, 0, 197.396, 194.141);

    Assert.areEqual(letters, layout.letters);
    Assert.areEqual(0, layout.top);
    Assert.areEqual(197.396, layout.height);
    Assert.areEqual(194.141, layout.baseline);
  }
}
