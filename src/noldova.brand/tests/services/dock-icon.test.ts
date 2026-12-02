/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { DockIcon } from "@noldova/brand";

@TestClass
export class DockIconTests {
  @TestMethod
  public setsTheIconOnAppleGridWithItsShadow(): void {
    const icon = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"A\"><rect width=\"512\" height=\"512\" rx=\"112\" fill=\"#3b5bdb\"/></svg>";

    Assert.areEqual(
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1024 1024\"><defs><filter id=\"shadow\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"130%\">"
        + "<feGaussianBlur stdDeviation=\"5\"/></filter></defs>"
        + "<rect x=\"100\" y=\"110\" width=\"824\" height=\"824\" rx=\"180.25\" fill=\"#000000\" fill-opacity=\"0.3\" filter=\"url(#shadow)\"/>"
        + "<svg x=\"100\" y=\"100\" width=\"824\" height=\"824\" viewBox=\"0 0 512 512\"><rect width=\"512\" height=\"512\" rx=\"112\" fill=\"#3b5bdb\"/></svg></svg>",
      new DockIcon().build(icon));
  }

  @TestMethod
  public givesTheTilesSizeInsideAnIconOfASize(): void {
    Assert.areEqual(824, new DockIcon().tileAt(1024));
    Assert.areEqual(412, new DockIcon().tileAt(512));
    Assert.areEqual(13, new DockIcon().tileAt(16));
    Assert.areEqual(1024, DockIcon.canvas);
    Assert.areEqual(100, DockIcon.inset);
    Assert.areEqual(824, DockIcon.tile);
  }
}
