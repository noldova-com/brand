/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

declare module "opentype.js" {
  export class Path {
    public moveTo(x: number, y: number): void;
    public lineTo(x: number, y: number): void;
    public curveTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number): void;
    public close(): void;
  }

  export interface GlyphOptions {
    name: string;
    unicode?: number | undefined;
    advanceWidth: number;
    path: Path;
  }

  export class Glyph {
    public constructor(options: GlyphOptions);
  }

  export interface FontOptions {
    familyName: string;
    styleName: string;
    unitsPerEm: number;
    ascender: number;
    descender: number;
    glyphs: Glyph[];
    copyright: string;
    license: string;
    licenseURL: string;
    version: string;
    manufacturer: string;
    weightClass: number;
    fsSelection: number;
    createdTimestamp: number;
  }

  export class Font {
    public constructor(options: FontOptions);
    public toArrayBuffer(): ArrayBuffer;
  }

  const opentype: { Path: typeof Path; Glyph: typeof Glyph; Font: typeof Font };
  export default opentype;
}
