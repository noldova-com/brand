/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { IcnsFile, IconContainers, RasterFormat, RasterImage, RenderedImage } from "@noldova/brand";

@TestClass
export class IcnsFileTests {
  @TestMethod
  public isAnIcns(): void {
    Assert.areEqual(RasterFormat.Icns, new IcnsFile("icons/a.icns", []).format);
  }

  @TestMethod
  public writesItsContainerHoldingTheRenderedImages(): void {
    const rendered = [new RenderedImage(16, new Uint8Array([16, 16])), new RenderedImage(32, new Uint8Array([32, 32, 32]))];
    const file = new IcnsFile("icons/a.icns", [new RasterImage(16, (source: string) => source), new RasterImage(32, (source: string) => source)]);

    Assert.areEqual(JSON.stringify([...new IconContainers().icns(rendered)]), JSON.stringify([...file.write(rendered)]));
  }
}
