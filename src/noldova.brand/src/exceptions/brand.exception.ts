/**
 * @license
 * Copyright (c) Noldova.
 *
 * This source code is licensed under the license found in the
 * LICENSE file in the root directory of this source tree.
 */

export class BrandException extends Error {
  public override readonly name: string = "BrandException";

  public constructor(message: string) {
    super(message);
  }
}
