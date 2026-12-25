/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class Resources {
  public static readonly base128Name: string = "UIntBase128";
  public static readonly browserName: string = "Browser";
  public static readonly closePath: string = "Z";
  public static readonly commanderName: string = "Commander";
  public static readonly commitlineName: string = "Commitline";
  public static readonly currentColour: string = "currentColor";
  public static readonly desktopName: string = "Desktop";
  public static readonly fontCopyright: string = "Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter). Copyright (c) 2026 Noldova, for Noldova Sans Rounded, derived from Inter through Noldova Sans.";
  public static readonly fontFamilyName: string = "Noldova Sans Rounded";
  public static readonly fontFolder: string = "fonts";
  public static readonly fontLicence: string = "This Font Software is licensed under the SIL Open Font License, Version 1.1.";
  public static readonly fontLicenceFile: string = "fonts/OFL.txt";
  public static readonly fontLicenceSource: string = "fonts/noldova-sans-rounded/OFL.txt";
  public static readonly fontLicenceUrl: string = "https://openfontlicense.org";
  public static readonly fontManufacturer: string = "Noldova";
  public static readonly fontMetrics: readonly string[] = ["unitsPerEm", "ascender", "descender", "capHeight", "xHeight"];
  public static readonly fontOtfFile: string = "fonts/noldova-sans-rounded-bold.otf";
  public static readonly fontSource: string = "fonts/noldova-sans-rounded/glyphs.json";
  public static readonly fontStyleName: string = "Bold";
  public static readonly fontVersion: string = "Version 1.000";
  public static readonly fontWoff2File: string = "fonts/noldova-sans-rounded-bold.woff2";
  public static readonly gposScripts: readonly string[] = ["DFLT", "latn"];
  public static readonly gposTag: string = "GPOS";
  public static readonly hash: string = "#";
  public static readonly headTag: string = "head";
  public static readonly iconsFolder: string = "icons";
  public static readonly int16Name: string = "int16";
  public static readonly kernTag: string = "kern";
  public static readonly listJoin: string = ", ";
  public static readonly logosFolder: string = "logos";
  public static readonly noColour: string = "none";
  public static readonly noldovaIconLetter: string = "N";
  public static readonly noldovaFileName: string = "noldova";
  public static readonly noldovaName: string = "Noldova";
  public static readonly noKerning: string = "A GPOS table needs at least one kerning pair.";
  public static readonly notdefName: string = ".notdef";
  public static readonly quote: string = "\"";
  public static readonly slash: string = "/";
  public static readonly space: string = " ";
  public static readonly svgEnd: string = "</svg>";
  public static readonly svgViewBoxStart: string = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"";
  public static readonly tagLength: number = 4;
  public static readonly tagJoin: string = "><";
  public static readonly tagEnd: string = ">";
  public static readonly teamRunName: string = "TeamRun";
  public static readonly templateColour: string = "#000000";
  public static readonly terminalName: string = "Terminal";
  public static readonly trayIcoSuffix: string = ".ico";
  public static readonly trayPngSuffix: string = ".png";
  public static readonly trayPngLargeSuffix: string = "@2x.png";
  public static readonly trayTemplateSuffix: string = "Template.png";
  public static readonly trayTemplateLargeSuffix: string = "Template@2x.png";
  public static readonly trayGapsEnd: string = "</mask></defs><g mask=\"url(#gaps)\">";
  public static readonly trayGroupEnd: string = "</g>";
  public static readonly turnedFromLetter: string = "V";
  public static readonly turnedLetter: string = "A";
  public static readonly uint8Name: string = "uint8";
  public static readonly uint16Name: string = "uint16";
  public static readonly uint32Name: string = "uint32";
  public static readonly woff2Tags: readonly string[] = ["cmap", "head", "hhea", "hmtx", "maxp", "name", "OS/2", "post", "cvt ", "fpgm", "glyf",
    "loca", "prep", "CFF ", "VORG", "EBDT", "EBLC", "gasp", "hdmx", "kern", "LTSH", "PCLT", "VDMX", "vhea", "vmtx", "BASE", "GDEF", "GPOS",
    "GSUB", "EBSC", "JSTF", "MATH", "CBDT", "CBLC", "COLR", "CPAL", "SVG ", "sbix", "acnt", "avar", "bdat", "bloc", "bsln", "cvar", "fdsc",
    "feat", "fmtx", "fvar", "gvar", "hsty", "just", "lcar", "mort", "morx", "opbd", "prop", "trak", "Zapf", "Silf", "Glat", "Gloc", "Feat",
    "Sill"];
  public static readonly woff2TransformedTags: readonly string[] = ["glyf", "loca"];
  public static readonly zero: string = "0";

  public static formatIconFile(file: string): string {
    return `icons/${file}.svg`;
  }

  public static formatSmallIconFile(file: string): string {
    return `icons/${file}-small.svg`;
  }

  public static formatLogoSource(logo: string): string {
    return `logos/${logo}.svg`;
  }

  public static formatLogoFile(logo: string, background: string): string {
    return `logos/${logo}-on-${background}.svg`;
  }

  public static formatTitle(name: string): string {
    return `<title>${name}</title>`;
  }

  public static formatColourValue(colour: string): string {
    return `"${colour}"`;
  }

  public static formatSvgStart(name: string): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="${name}">`;
  }

  public static formatTile(colour: string): string {
    return `<rect width="512" height="512" rx="112" fill="${colour}"/>`;
  }

  public static formatEdge(colour: string, inset: string, extent: string, radius: string, width: string): string {
    return `<rect x="${inset}" y="${inset}" width="${extent}" height="${extent}" rx="${radius}" fill="none" stroke="${colour}" stroke-width="${width}"/>`;
  }

  public static formatSizedIconFile(file: string, size: number): string {
    return `icons/${file}-${size}.svg`;
  }

  public static formatDockIcon(canvas: number, inset: number, tile: number, radius: number, children: string): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvas} ${canvas}"><defs><filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">`
      + `<feGaussianBlur stdDeviation="5"/></filter></defs>`
      + `<rect x="${inset}" y="${inset + 10}" width="${tile}" height="${tile}" rx="${radius}" fill="#000000" fill-opacity="0.3" filter="url(#shadow)"/>`
      + `<svg x="${inset}" y="${inset}" width="${tile}" height="${tile}" viewBox="0 0 512 512">${children}</svg></svg>`;
  }

  public static formatPngFile(name: string, size: number): string {
    return `icons/${name}-${size}.png`;
  }

  public static formatDockPngFile(name: string, size: number): string {
    return `icons/${name}-dock-${size}.png`;
  }

  public static formatIcoFile(name: string): string {
    return `icons/${name}.ico`;
  }

  public static formatFaviconFile(name: string): string {
    return `icons/${name}-favicon.ico`;
  }

  public static formatTrayFile(app: string, state: string, suffix: string): string {
    return `icons/tray/${app}/tray-${state}${suffix}`;
  }

  public static formatTraySvgStart(name: string): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="96 96 320 320" role="img" aria-label="${name}">`;
  }

  public static formatTrayFit(centre: number, scale: string, glyph: string): string {
    return `<g transform="translate(${centre} ${centre}) scale(${scale}) translate(${-centre} ${-centre})">${glyph}</g>`;
  }

  public static formatTrayStrokeWidth(width: string): string {
    return ` stroke-width="${width}"`;
  }

  public static formatPaint(start: string, colour: string): string {
    return `${start}${colour}"`;
  }

  public static formatGlyphFile(app: string, background: string): string {
    return `icons/${app}-glyph-on-${background}.svg`;
  }

  public static formatGlyphSvgStart(viewBox: string, name: string): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${name}">`;
  }

  public static formatViewBox(left: number, top: number, width: number, height: number): string {
    return `${left} ${top} ${width} ${height}`;
  }

  public static formatTrayGapsStart(start: number, extent: number): string {
    return `<defs><mask id="gaps"><rect x="${start}" y="${start}" width="${extent}" height="${extent}" fill="#ffffff"/>`;
  }

  public static formatTrayGap(x: number, y: number, radius: number): string {
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="#000000"/>`;
  }

  public static formatTrayDot(x: number, y: number, radius: number, colour: string): string {
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${colour}"/>`;
  }

  public static formatTrayRing(x: number, y: number, radius: number, width: number, colour: string): string {
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="none" stroke="${colour}" stroke-width="${width}"/>`;
  }

  public static formatPixelSize(path: string, size: string, width: string, height: string): string {
    return `${path}'s ${size} pixel image rendered at ${width} by ${height} pixels.`;
  }

  public static formatStrayColour(path: string, size: string, colour: string, found: string): string {
    return `${path}'s ${size} pixel image is a macOS template image, drawn in ${colour} alone with alpha, but has a pixel of ${found}.`;
  }

  public static formatIcnsFile(name: string): string {
    return `icons/${name}.icns`;
  }

  public static formatNotAnIcoSize(size: string): string {
    return `An ICO file holds images from 1 to 256 pixels wide, not ${size}.`;
  }

  public static formatNotAnIcnsSize(size: string, sizes: string): string {
    return `An ICNS file holds images of ${sizes} pixels, not ${size}.`;
  }

  public static formatRenderedSizes(path: string, expected: string, found: string): string {
    return `${path} is built from images of ${expected} pixels, but was given ${found}.`;
  }

  public static formatNotOnePng(path: string, count: string): string {
    return `${path} is one PNG image, but was given ${count}.`;
  }

  public static formatFolderFile(folder: string, file: string): string {
    return `${folder}/${file}`;
  }

  public static formatFolderFiles(folder: string, expected: string, found: string): string {
    return `${folder}/ must hold exactly ${expected}, one source for each, but holds ${found}.`;
  }

  public static formatTag(name: string): string {
    return `<${name}>`;
  }

  public static formatIconSubject(name: string): string {
    return `The ${name} icon`;
  }

  public static formatLogoSubject(logo: string): string {
    return `The ${logo} logo`;
  }

  public static formatOtherPaint(subject: string): string {
    return `${subject}'s source sets a colour other than by a fill or stroke attribute in double quotes, such as by a style attribute, a <style> element, single quotes, color or stop-color; draw it with those two attributes alone.`;
  }

  public static formatUnfilledShapes(subject: string, shapes: string): string {
    return `${subject}'s source draws ${shapes} with no fill on itself or an ancestor, which SVG paints black; give each a fill, or fill="none".`;
  }

  public static formatNotAnIcon(name: string, start: string): string {
    return `The ${name} icon's source must start with ${start}, the 512 by 512 view box that every icon shares, labelled with the app's name.`;
  }

  public static formatTileMissing(name: string, tile: string): string {
    return `The ${name} icon's source must draw its tile as ${tile}.`;
  }

  public static formatNotAColour(name: string, value: string): string {
    return `The ${name} icon's glyph uses "${value}", which is not a colour: a colour is # and six lowercase hexadecimal digits, such as #ffffff, or none.`;
  }

  public static formatNotASize(size: string): string {
    return `An icon's size is a whole number of pixels from 1, not ${size}.`;
  }

  public static formatNotALogo(logo: string, start: string, title: string): string {
    return `The ${logo} logo's source must start with ${start} and hold ${title}.`;
  }

  public static formatNotOneColour(logo: string, value: string): string {
    return `The ${logo} logo's source uses "${value}": a logo is drawn in currentColor alone, or none, so the build gives each background its colour.`;
  }

  public static formatLowContrast(name: string, glyph: string, tile: string, contrast: string): string {
    return `The ${name} icon's glyph colour ${glyph} has a contrast of ${contrast}:1 on its tile ${tile}; it must be at least 3:1.`;
  }

  public static formatUnmeasuredShape(subject: string, shape: string): string {
    return `${subject}'s glyph draws ${shape}, whose extent its glyph file can't measure; draw the glyph with <g>, <circle>, <ellipse>, <rect> and <path> alone.`;
  }

  public static formatUnmeasuredCommand(subject: string, command: string): string {
    return `${subject}'s glyph has a path command ${command}, whose extent its glyph file can't measure; draw its paths with M, L, H, V, C and Z, in either case.`;
  }

  public static formatUnmeasuredTransform(subject: string, shape: string, transform: string): string {
    return `${subject}'s glyph transforms ${shape} by "${transform}", whose extent its glyph file can't measure; transform a shape by translate(x y) and rotate(angle) alone, an <ellipse> by translate(x y) alone, and a <g> not at all.`;
  }

  public static formatSquareStroke(subject: string, shape: string): string {
    return `${subject}'s glyph strokes ${shape} without round caps and joins, whose extent its glyph file can't measure; give the glyph stroke-linecap="round" and stroke-linejoin="round".`;
  }

  public static formatUnreadAttributes(subject: string, tag: string, text: string): string {
    return `${subject}'s glyph gives ${tag} "${text}", which its glyph file can't read; write each attribute as name="value", in double quotes with no space around =.`;
  }

  public static formatUnopenedTag(subject: string, tag: string): string {
    return `${subject}'s glyph closes ${tag} before opening it, so its glyph file can't tell which attributes its shapes inherit.`;
  }

  public static formatEmptyGlyph(subject: string): string {
    return `${subject}'s glyph draws no shape, so its glyph file has nothing to show.`;
  }

  public static formatNotANumber(subject: string, shape: string, attribute: string, value: string): string {
    return `${subject}'s glyph gives ${shape} ${attribute}="${value}", which is not a number.`;
  }

  public static formatPoint(x: string, y: string): string {
    return `${x} ${y}`;
  }

  public static formatMove(point: string): string {
    return `M${point}`;
  }

  public static formatLine(point: string): string {
    return `L${point}`;
  }

  public static formatCurve(control1: string, control2: string, point: string): string {
    return `C${control1} ${control2} ${point}`;
  }

  public static formatWordmark(viewBox: string, name: string, path: string): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${name}"><title>${name}</title><path fill="currentColor" d="${path}"/></svg>\n`;
  }

  public static formatGlyphPath(colour: string, path: string): string {
    return `<path fill="${colour}" d="${path}"/>`;
  }

  public static formatNoldovaIcon(start: string, tile: string, edge: string, glyph: string): string {
    return `${start}\n  ${tile}\n  ${edge}\n  ${glyph}\n</svg>\n`;
  }

  public static formatNotAFontSource(path: string): string {
    return `${path} must be a JSON object with unitsPerEm, ascender, descender, capHeight and xHeight, numbers, glyphs, each character's glyph, and kerning, a list of [left, right, value] pairs.`;
  }

  public static formatNotAGlyph(letter: string): string {
    return `The glyph of "${letter}" must be an object with advance, a number, and contours, a list of contours, each a list of points that starts with [x, y] and goes on with [x, y] for a line or [x1, y1, x2, y2, x, y] for a curve.`;
  }

  public static formatNoGlyph(letter: string, letters: string): string {
    return `Noldova Sans Rounded has no "${letter}"; it draws ${letters}.`;
  }

  public static formatNotATag(tag: string): string {
    return `"${tag}" is not a table tag: a tag is four characters of one byte each.`;
  }

  public static formatGlyphName(codePoint: number): string {
    return `uni${codePoint.toString(16).toUpperCase().padStart(4, "0")}`;
  }

  public static formatNotOneCodePoint(character: string): string {
    return `A glyph in a font file is named after one character of one code point, not "${character}".`;
  }

  public static formatOutOfRange(kind: string, value: string): string {
    return `${value} doesn't fit a font file's ${kind}.`;
  }

  public static formatNotAnSfnt(length: string): string {
    return `The ${length} bytes are not an OpenType font: its table directory or a table runs past the end.`;
  }

  public static formatNoTable(tag: string): string {
    return `The font has no "${tag}" table.`;
  }

  public static formatPatchPastEnd(tag: string, offset: string, length: string): string {
    return `A patch at ${offset} runs past the end of the "${tag}" table, ${length} bytes long.`;
  }

  public static formatNotAGlyphPair(left: string, right: string): string {
    return `The font kerns "${left}" and "${right}", but it has no glyph for one of them.`;
  }

  public static formatPairSetTooLarge(glyph: string, count: string): string {
    return `Glyph ${glyph} kerns against ${count} glyphs, more than one GPOS subtable holds.`;
  }
}
