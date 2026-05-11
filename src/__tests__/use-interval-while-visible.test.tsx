/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/use-interval-while-visible.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useIntervalWhileVisible } from "@/lib/use-interval-while-visible";

describe("useIntervalWhileVisible", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("does not schedule interval while the document is hidden", () => {
    vi.useFakeTimers();
    const cb = vi.fn();
    const spy = vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");

    renderHook(() => useIntervalWhileVisible(cb, 1000));
    vi.advanceTimersByTime(10_000);
    expect(cb).not.toHaveBeenCalled();

    spy.mockRestore();
  });

  it("invokes callback on interval while visible", () => {
    vi.useFakeTimers();
    const cb = vi.fn();
    renderHook(() => useIntervalWhileVisible(cb, 1000));
    vi.advanceTimersByTime(2500);
    expect(cb.mock.calls.length).toBeGreaterThanOrEqual(2);
  });
});
