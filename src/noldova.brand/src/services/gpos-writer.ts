/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import "@noldova/context.core";
import { BrandException } from "../exceptions/brand.exception.js";
import { FontBytes } from "../models/font-bytes.js";
import type { KerningPair } from "../models/kerning-pair.js";
import { PairSet } from "../models/pair-set.js";
import { PairValue } from "../models/pair-value.js";
import { SfntTable } from "../models/sfnt-table.js";
import { Resources } from "../resources.js";

export class GposWriter {
  private static readonly COVERAGE_FORMAT: number = 1;
  private static readonly EXTENSION_FORMAT: number = 1;
  private static readonly EXTENSION_LOOKUP: number = 9;
  private static readonly EXTENSION_RECORD: number = 8;
  private static readonly HEADER: number = 10;
  private static readonly LOOKUP_HEADER: number = 6;
  private static readonly NO_FEATURE: number = 0xffff;
  private static readonly PAIR_LOOKUP: number = 2;
  private static readonly PAIR_FORMAT: number = 1;
  private static readonly SCRIPT_COUNT_SIZE: number = 2;
  private static readonly SCRIPT_RECORD: number = 6;
  private static readonly SUBTABLE_BUDGET: number = 60000;
  private static readonly SUBTABLE_HEADER: number = 14;
  private static readonly VERSION_MAJOR: number = 1;
  private static readonly X_ADVANCE: number = 0x0004;
  public static readonly subtableBudget: number = GposWriter.SUBTABLE_BUDGET;

  public write(kerning: readonly KerningPair[], glyphIds: ReadonlyMap<string, number>): SfntTable {
    const subtables = GposWriter.subtablesOf(GposWriter.pairSetsOf(kerning, glyphIds));
    const scriptList = GposWriter.scriptList();
    const featureList = GposWriter.featureList();
    const lookupList = GposWriter.lookupList(subtables);
    const gpos = new FontBytes();
    gpos.uint16(GposWriter.VERSION_MAJOR);
    gpos.uint16(0);
    gpos.uint16(GposWriter.HEADER);
    gpos.uint16(GposWriter.HEADER + scriptList.length);
    gpos.uint16(GposWriter.HEADER + scriptList.length + featureList.length);
    gpos.raw(scriptList);
    gpos.raw(featureList);
    gpos.raw(lookupList);
    return new SfntTable(Resources.gposTag, gpos.toArray());
  }

  private static pairSetsOf(kerning: readonly KerningPair[], glyphIds: ReadonlyMap<string, number>): PairSet[] {
    if (kerning.length === 0)
      throw new BrandException(Resources.noKerning);

    const sets = new Map<number, PairValue[]>();
    for (const pair of kerning) {
      const left = glyphIds.get(pair.left);
      const right = glyphIds.get(pair.right);
      if (Object.isUndefined(left) || Object.isUndefined(right))
        throw new BrandException(Resources.formatNotAGlyphPair(pair.left, pair.right));

      sets.set(left, [...sets.get(left) ?? [], new PairValue(right, pair.value)]);
    }

    return [...sets].sort(([first], [second]) => first - second)
      .map(([first, seconds]) => new PairSet(first, seconds.sort((one, other) => one.second - other.second)));
  }

  private static subtablesOf(sets: readonly PairSet[]): Uint8Array[] {
    const subtables: Uint8Array[] = [];
    let chunk: PairSet[] = [];
    let size = GposWriter.SUBTABLE_HEADER;
    for (const set of sets) {
      if (GposWriter.SUBTABLE_HEADER + set.size > GposWriter.SUBTABLE_BUDGET)
        throw new BrandException(Resources.formatPairSetTooLarge(String(set.first), String(set.seconds.length)));

      if (chunk.length > 0 && size + set.size > GposWriter.SUBTABLE_BUDGET) {
        subtables.push(GposWriter.pairPos(chunk));
        chunk = [];
        size = GposWriter.SUBTABLE_HEADER;
      }

      chunk.push(set);
      size += set.size;
    }

    subtables.push(GposWriter.pairPos(chunk));
    return subtables;
  }

  private static pairPos(sets: readonly PairSet[]): Uint8Array {
    const header = GposWriter.HEADER + 2 * sets.length;
    const coverage = 4 + 2 * sets.length;
    const bytes = new FontBytes();
    bytes.uint16(GposWriter.PAIR_FORMAT);
    bytes.uint16(header);
    bytes.uint16(GposWriter.X_ADVANCE);
    bytes.uint16(0);
    bytes.uint16(sets.length);
    let offset = header + coverage;
    for (const set of sets) {
      bytes.uint16(offset);
      offset += 2 + 4 * set.seconds.length;
    }

    bytes.uint16(GposWriter.COVERAGE_FORMAT);
    bytes.uint16(sets.length);
    for (const set of sets)
      bytes.uint16(set.first);
    for (const set of sets) {
      bytes.uint16(set.seconds.length);
      for (const pair of set.seconds) {
        bytes.uint16(pair.second);
        bytes.int16(pair.value);
      }
    }

    return bytes.toArray();
  }

  private static lookupList(subtables: readonly Uint8Array[]): Uint8Array {
    const count = subtables.length;
    const records = GposWriter.LOOKUP_HEADER + 2 * count;
    const lookup = new FontBytes();
    lookup.uint16(1);
    lookup.uint16(4);
    lookup.uint16(GposWriter.EXTENSION_LOOKUP);
    lookup.uint16(0);
    lookup.uint16(count);
    subtables.forEach((_, index) => lookup.uint16(records + GposWriter.EXTENSION_RECORD * index));
    let data = records + GposWriter.EXTENSION_RECORD * count;
    subtables.forEach((subtable, index) => {
      lookup.uint16(GposWriter.EXTENSION_FORMAT);
      lookup.uint16(GposWriter.PAIR_LOOKUP);
      lookup.uint32(data - (records + GposWriter.EXTENSION_RECORD * index));
      data += subtable.length;
    });
    for (const subtable of subtables)
      lookup.raw(subtable);

    return lookup.toArray();
  }

  private static featureList(): Uint8Array {
    const features = new FontBytes();
    features.uint16(1);
    features.tag(Resources.kernTag);
    features.uint16(8);
    features.uint16(0);
    features.uint16(1);
    features.uint16(0);
    return features.toArray();
  }

  private static scriptList(): Uint8Array {
    const script = new FontBytes();
    script.uint16(4);
    script.uint16(0);
    script.uint16(0);
    script.uint16(GposWriter.NO_FEATURE);
    script.uint16(1);
    script.uint16(0);
    const scriptBytes = script.toArray();
    const scripts = new FontBytes();
    scripts.uint16(Resources.gposScripts.length);
    Resources.gposScripts.forEach((tag, index) => {
      scripts.tag(tag);
      scripts.uint16(GposWriter.SCRIPT_COUNT_SIZE + Resources.gposScripts.length * GposWriter.SCRIPT_RECORD + index * scriptBytes.length);
    });
    for (const _ of Resources.gposScripts)
      scripts.raw(scriptBytes);

    return scripts.toArray();
  }
}
