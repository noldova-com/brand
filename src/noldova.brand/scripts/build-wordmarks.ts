/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import type * as Brand from "../src/api/index.js";

const buildFolder = process.argv[2] ?? "";
const brand: typeof Brand = await import(pathToFileURL(join(buildFolder, "api", "index.js")).href);

try {
  const setter = new brand.WordmarkSetter(new brand.NoldovaSansRounded(await readFile(brand.NoldovaSansRounded.source, "utf8")));
  for (const logo of Object.values(brand.Logo))
    await writeFile(brand.Logos.sourceOf(logo), setter.build(logo));

  await writeFile(brand.NoldovaIcon.file, setter.buildNoldovaIcon());
}
catch (exception) {
  if (!(exception instanceof brand.BrandException))
    throw exception;

  console.error(exception.message);
  process.exitCode = 1;
}
