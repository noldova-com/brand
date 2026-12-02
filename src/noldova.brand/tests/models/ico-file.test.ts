/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { IcoFile, IconContainers, RasterFormat, RasterImage, RenderedImage } from "@noldova/brand";

@TestClass
export class IcoFileTests {
  @TestMethod
  public isAnIco(): void {
    Assert.areEqual(RasterFormat.Ico, new IcoFile("icons/a.ico", []).format);
  }

  @TestMethod
  public writesItsContainerHoldingTheRenderedImages(): void {
    const rendered = [new RenderedImage(16, new Uint8Array([16, 16])), new RenderedImage(32, new Uint8Array([32, 32, 32]))];
    const file = new IcoFile("icons/a.ico", [new RasterImage(16, (source: string) => source), new RasterImage(32, (source: string) => source)]);

    Assert.areEqual(JSON.stringify([...new IconContainers().ico(rendered)]), JSON.stringify([...file.write(rendered)]));
  }
}
