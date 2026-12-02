/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const buildFolder = process.argv[3] ?? "";
const brand = await import(pathToFileURL(join(buildFolder, "api", "index.js")).href);
const icons = [
  ...Object.values(brand.App).map(t => ({ source: brand.AppIcons.fileOf(t), outputs: [{ file: brand.AppIcons.fileOf(t), build: text => new brand.IconBuilder().build(t, text) }] })),
  {
    source: brand.NoldovaIcon.file,
    outputs: [
      { file: brand.NoldovaIcon.file, build: text => new brand.IconBuilder().buildNoldova(text) },
      ...brand.NoldovaIcon.sizes.map(size => ({ file: brand.NoldovaIcon.fileAt(size), build: text => new brand.IconBuilder().buildNoldova(text, size) }))
    ]
  }
];
const logos = Object.values(brand.Logo).map(t => ({
  source: brand.Logos.sourceOf(t),
  outputs: Object.values(brand.Background).map(background => ({ file: brand.Logos.fileOf(t, background), build: text => new brand.LogoBuilder().build(t, background, text) }))
}));

for (const [folder, parts] of [["icons", icons], ["logos", logos]]) {
  const expected = parts.map(t => t.source).sort();
  const sources = (await readdir(folder)).map(t => `${folder}/${t}`).sort();
  if (JSON.stringify(sources) !== JSON.stringify(expected)) {
    console.error(`${folder}/ must hold exactly ${expected.join(", ")}, one source for each, but holds ${sources.join(", ")}.`);
    process.exit(1);
  }

  await mkdir(join(buildFolder, folder), { recursive: true });
  for (const part of parts) {
    const text = await readFile(part.source, "utf8");
    for (const output of part.outputs) {
      try {
        await writeFile(join(buildFolder, output.file), output.build(text));
      }
      catch (exception) {
        if (!(exception instanceof brand.BrandException))
          throw exception;

        console.error(exception.message);
        process.exit(1);
      }
    }
  }
}
