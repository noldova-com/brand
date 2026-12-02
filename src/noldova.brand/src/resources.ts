/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class Resources {
  public static readonly browserName: string = "Browser";
  public static readonly commitlineName: string = "Commitline";
  public static readonly currentColour: string = "currentColor";
  public static readonly desktopName: string = "Desktop";
  public static readonly noColour: string = "none";
  public static readonly noldovaFileName: string = "noldova";
  public static readonly noldovaName: string = "Noldova";
  public static readonly quote: string = "\"";
  public static readonly svgViewBoxStart: string = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"";
  public static readonly tagJoin: string = "><";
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
