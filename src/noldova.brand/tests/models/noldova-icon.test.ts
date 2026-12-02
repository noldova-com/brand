/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { NoldovaIcon } from "@noldova/brand";

@TestClass
export class NoldovaIconTests {
  @TestMethod
  public drawsTheMarkInTheOnLightInkOnAWhiteTileWithAGreyEdge(): void {
    Assert.areEqual("icons/noldova.svg", NoldovaIcon.file);
    Assert.areEqual("Noldova", NoldovaIcon.label);
    Assert.areEqual("#ffffff", NoldovaIcon.tileColour);
    Assert.areEqual("#e0e0e0", NoldovaIcon.edgeColour);
    Assert.areEqual("#3b3b3b", NoldovaIcon.glyphColour);
    Assert.areEqual(JSON.stringify([16, 32, 64, 256]), JSON.stringify(NoldovaIcon.sizes));
    Assert.areEqual("icons/noldova-32.svg", NoldovaIcon.fileAt(32));
  }
}
