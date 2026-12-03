/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { TrayStyle } from "@noldova/brand";

@TestClass
export class TrayStyleTests {
  @TestMethod
  public namesTheTemplateAndTheGlyphsForADarkAndALightTaskbar(): void {
    Assert.areEqual(JSON.stringify(["template", "on-dark", "on-light"]), JSON.stringify(Object.values(TrayStyle)));
  }
}
