/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { BuiltFile } from "@noldova/brand";

@TestClass
export class BuiltFileTests {
  @TestMethod
  public keepsItsPathAndBuildsWithItsBuilder(): void {
    const file = new BuiltFile("icons/a.svg", (source: string) => source.toUpperCase());

    Assert.areEqual("icons/a.svg", file.path);
    Assert.areEqual("<SVG/>", file.build("<svg/>"));
  }
}
