/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/workspace-server-url-sync.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import { workspaceServerPropsMatchUrl } from "@/lib/workspace-url";

/**
 * Guards against applying RSC props to workspace UI when the address bar
 * was already updated via `history.replaceState` (in-app tab clicks).
 * Without this, `useEffect([activeTab])` can reset `uiTab` and tabs look "dead".
 */
describe("workspaceServerPropsMatchUrl", () => {
  it("returns false when the server still thinks overview but the URL tab is vault", () => {
    expect(
      workspaceServerPropsMatchUrl("overview", "notices", "vault", "notices"),
    ).toBe(false);
  });

  it("returns true once server props match the live URL-derived tab and module", () => {
    expect(workspaceServerPropsMatchUrl("vault", "notices", "vault", "notices")).toBe(true);
  });

  it("returns false when module in URL does not match server module slug yet", () => {
    expect(
      workspaceServerPropsMatchUrl("operations", "notices", "operations", "complaints"),
    ).toBe(false);
  });

  it("returns true for operations when both tab and module agree", () => {
    expect(
      workspaceServerPropsMatchUrl("operations", "complaints", "operations", "complaints"),
    ).toBe(true);
  });
});
