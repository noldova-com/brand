/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Resources } from "../resources.js";

export class DockIcon {
  private static readonly TILE_RADIUS: number = 112;
  private static readonly VIEW_BOX: number = 512;
  public static readonly canvas: number = 1024;
  public static readonly inset: number = 100;
  public static readonly tile: number = 824;

  public build(icon: string): string {
    const children = icon.slice(icon.indexOf(Resources.tagEnd) + 1, icon.lastIndexOf(Resources.svgEnd));

    return Resources.formatDockIcon(DockIcon.canvas, DockIcon.inset, DockIcon.tile, DockIcon.TILE_RADIUS * DockIcon.tile / DockIcon.VIEW_BOX, children);
  }

  public tileAt(size: number): number {
    return Math.round(size * DockIcon.tile / DockIcon.canvas);
  }
}
