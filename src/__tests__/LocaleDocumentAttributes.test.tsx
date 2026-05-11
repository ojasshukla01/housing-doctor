/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/LocaleDocumentAttributes.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LocaleDocumentAttributes } from "@/components/LocaleDocumentAttributes";

describe("LocaleDocumentAttributes", () => {
  it("syncs the document language for Marathi pages", () => {
    render(<LocaleDocumentAttributes locale="mr" />);

    expect(document.documentElement.lang).toBe("mr-IN");
    expect(document.documentElement.dir).toBe("ltr");
  });

  it("syncs the document language for Hindi pages", () => {
    render(<LocaleDocumentAttributes locale="hi" />);

    expect(document.documentElement.lang).toBe("hi-IN");
  });
});
