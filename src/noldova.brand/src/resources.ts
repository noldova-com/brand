/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class Resources {
  public static readonly browserName: string = "Browser";
  public static readonly commanderName: string = "Commander";
  public static readonly commitlineName: string = "Commitline";
  public static readonly currentColour: string = "currentColor";
  public static readonly desktopName: string = "Desktop";
  public static readonly iconsFolder: string = "icons";
  public static readonly listJoin: string = ", ";
  public static readonly logosFolder: string = "logos";
  public static readonly noColour: string = "none";
  public static readonly noldovaFileName: string = "noldova";
  public static readonly noldovaName: string = "Noldova";
  public static readonly quote: string = "\"";
  public static readonly slash: string = "/";
  public static readonly svgEnd: string = "</svg>";
  public static readonly svgViewBoxStart: string = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"";
  public static readonly tagJoin: string = "><";
  public static readonly tagEnd: string = ">";
  public static readonly teamRunName: string = "TeamRun";
  public static readonly terminalName: string = "Terminal";

  public static formatIconFile(file: string): string {
    return `icons/${file}.svg`;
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
}
