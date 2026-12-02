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
    Assert.areEqual(216, NoldovaIcon.glyphHeight);
    Assert.areEqual(512, NoldovaIcon.sourceSize);
  }

  @TestMethod
  public drawsTheEdgeOneDevicePixelWideAndWhollyInsideTheTileAtEachSize(): void {
    Assert.areEqual(
      "<rect x=\"0.5\" y=\"0.5\" width=\"511\" height=\"511\" rx=\"111.5\" fill=\"none\" stroke=\"#e0e0e0\" stroke-width=\"1\"/>",
      NoldovaIcon.edgeAt(512));
    Assert.areEqual(
      "<rect x=\"8\" y=\"8\" width=\"496\" height=\"496\" rx=\"104\" fill=\"none\" stroke=\"#e0e0e0\" stroke-width=\"16\"/>",
      NoldovaIcon.edgeAt(32));
    Assert.areEqual(
      "<rect x=\"0.256\" y=\"0.256\" width=\"511.488\" height=\"511.488\" rx=\"111.744\" fill=\"none\" stroke=\"#e0e0e0\" stroke-width=\"0.512\"/>",
      NoldovaIcon.edgeAt(1000));
  }
}
