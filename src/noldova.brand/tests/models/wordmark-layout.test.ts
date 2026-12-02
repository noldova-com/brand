/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { WordmarkLayout } from "@noldova/brand";

@TestClass
export class WordmarkLayoutTests {
  @TestMethod
  public keepsItsLettersGapsViewBoxAndBaseline(): void {
    const layout = new WordmarkLayout([["N", 0], ["O", 33.463]], 0, 197.396, 194.141);

    Assert.areEqual(JSON.stringify([["N", 0], ["O", 33.463]]), JSON.stringify(layout.letters));
    Assert.areEqual(0, layout.top);
    Assert.areEqual(197.396, layout.height);
    Assert.areEqual(194.141, layout.baseline);
  }
}
