/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Assert, TestClass, TestMethod } from "@noldova/context.testing";
import { Logo, Logos, Wordmarks } from "@noldova/brand";

@TestClass
export class WordmarksTests {
  @TestMethod
  public setsEachWordmarkInCapitalsWithNoGapBeforeItsFirstLetter(): void {
    for (const logo of Object.values(Logo)) {
      const letters = Wordmarks.layoutOf(logo).letters;

      Assert.areEqual(Logos.nameOf(logo).toUpperCase(), letters.map(([letter]) => letter).join(""), logo);
      Assert.areEqual(0, letters[0]?.[1], logo);
    }
  }

  @TestMethod
  public keepsTheGapsOfTheWordmarksBeforeNoldovaSansRounded(): void {
    Assert.areEqual(
      JSON.stringify([["N", 0], ["O", 33.463], ["L", 32.291], ["D", 25.651], ["O", 25.13], ["V", 20.182], ["A", -2.636]]),
      JSON.stringify(Wordmarks.layoutOf(Logo.NoldovaWordmark).letters));
    Assert.areEqual(
      JSON.stringify([["T", 0], ["E", 22.917], ["A", 17.058], ["M", 26.692], ["R", 39.453], ["U", 33.463], ["N", 42.318]]),
      JSON.stringify(Wordmarks.layoutOf(Logo.TeamRunWordmark).letters));
  }

  @TestMethod
  public keepsTheViewBoxesAndBaselinesOfTheWordmarksBeforeIt(): void {
    const noldova = Wordmarks.layoutOf(Logo.NoldovaWordmark);
    const commander = Wordmarks.layoutOf(Logo.CommanderWordmark);

    Assert.areEqual(190.844, Wordmarks.capHeight);
    Assert.areEqual("0 197.396 194.141", `${noldova.top} ${noldova.height} ${noldova.baseline}`);
    Assert.areEqual("56.203 201.396 252.344", `${commander.top} ${commander.height} ${commander.baseline}`);
    Assert.areEqual(commander.baseline, Wordmarks.layoutOf(Logo.CommitlineWordmark).baseline);
  }
}
