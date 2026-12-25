/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

import "@noldova/context.core";
import { type Browser, chromium, type Page } from "playwright";

import type * as Brand from "../src/api/index.js";

import { FontFiles } from "./font-files.ts";

const buildFolder = process.argv[3];
if (Object.isUndefined(buildFolder))
  throw new Error("The asset build needs the build folder as its second argument.");

const brand: typeof Brand = await import(pathToFileURL(join(buildFolder, "api", "index.js")).href);
const assets = new brand.BrandAssets();

interface CanvasPixels {
  readonly data: number[];
  readonly height: number;
  readonly width: number;
}

class SvgRenderer {
  private static readonly LARGEST: number = 1024;
  private static readonly PNG_HEIGHT: number = 20;
  private static readonly PNG_WIDTH: number = 16;

  private readonly browser: Browser;
  private readonly page: Page;
  private readonly rendered: Map<string, Uint8Array> = new Map<string, Uint8Array>();

  private constructor(browser: Browser, page: Page) {
    this.browser = browser;
    this.page = page;
  }

  public static async launchAsync(): Promise<SvgRenderer> {
    const browser = await chromium.launch();
    const page = await browser.newPage({ deviceScaleFactor: 1, viewport: { width: SvgRenderer.LARGEST, height: SvgRenderer.LARGEST } });

    return new SvgRenderer(browser, page);
  }

  public async renderAsync(svg: string, size: number): Promise<Uint8Array> {
    const key = `${size} ${svg}`;
    const known = this.rendered.get(key);
    if (!Object.isUndefined(known))
      return known;

    const png = await this.drawAsync(svg, size);
    this.rendered.set(key, png);

    return png;
  }

  private async drawAsync(svg: string, size: number): Promise<Uint8Array> {
    await this.page.setContent(`<!doctype html><html><body style="margin:0;background:transparent"><img width="${size}" height="${size}" src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}"></body></html>`);
    await this.page.evaluate("Promise.all([...document.images].map(t => t.decode()))");

    return await this.page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  }

  public async pixelsAsync(png: Uint8Array, image: Brand.RasterImage): Promise<Brand.ImagePixels> {
    if (Object.isNull(image.colour)) {
      const header = new DataView(png.buffer, png.byteOffset, png.byteLength);

      return new brand.ImagePixels(header.getUint32(SvgRenderer.PNG_WIDTH), header.getUint32(SvgRenderer.PNG_HEIGHT), new Uint8Array());
    }

    const found: CanvasPixels = await this.page.evaluate(async (base64: string) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (context === null)
        throw new Error("The page has no 2D canvas to read the rendered image's pixels.");

      context.drawImage(image, 0, 0);

      return { width: canvas.width, height: canvas.height, data: [...context.getImageData(0, 0, canvas.width, canvas.height).data] };
    }, Buffer.from(png).toString("base64"));

    return new brand.ImagePixels(found.width, found.height, new Uint8Array(found.data));
  }

  public async closeAsync(): Promise<void> {
    await this.browser.close();
  }
}

const renderer = await SvgRenderer.launchAsync();

try {
  for (const folder of assets.folders()) {
    assets.checkFolder(folder, await readdir(folder));
    await mkdir(join(buildFolder, folder), { recursive: true });
  }

  for (const source of assets.sources()) {
    const text = await readFile(source.path, "utf8");
    for (const builtFile of source.builtFiles)
      await writeFile(join(buildFolder, builtFile.path), builtFile.build(text));

    for (const rasterFile of source.rasterFiles) {
      const rendered: Brand.RenderedImage[] = [];
      for (const image of rasterFile.images) {
        const png = await renderer.renderAsync(image.build(Object.isNull(image.path) ? text : await readFile(image.path, "utf8")), image.size);
        rasterFile.check(image, await renderer.pixelsAsync(png, image));
        rendered.push(new brand.RenderedImage(image.size, png));
      }

      await mkdir(dirname(join(buildFolder, rasterFile.path)), { recursive: true });
      await writeFile(join(buildFolder, rasterFile.path), rasterFile.write(rendered));
    }
  }

  await FontFiles.buildAsync(brand, buildFolder);
}
catch (exception) {
  if (!(exception instanceof brand.BrandException))
    throw exception;

  console.error(exception.message);
  process.exitCode = 1;
}
finally {
  await renderer.closeAsync();
}
