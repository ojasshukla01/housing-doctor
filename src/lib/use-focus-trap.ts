/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/use-focus-trap
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { RefObject } from "react";
import { useEffect, useRef } from "react";

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"])',
  "select:not([disabled]):not([tabindex='-1'])",
  "textarea:not([disabled]):not([tabindex='-1'])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  );
}

export type UseFocusTrapOptions = {
  active: boolean;
  onEscape?: () => void;
};

/**
 * Trap Tab focus inside `containerRef` while `active`. Restores focus to `previouslyFocused` on deactivate.
 */
export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  options: UseFocusTrapOptions,
): void {
  const { active, onEscape } = options;
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;
    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const maybeRoot = containerRef.current;
    if (!(maybeRoot instanceof HTMLElement)) return;
    const root = maybeRoot;

    const focusables = getFocusable(root);
    if (focusables.length > 0) {
      focusables[0]?.focus();
    } else {
      root.setAttribute("tabindex", "-1");
      root.focus();
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onEscape?.();
        return;
      }
      if (e.key !== "Tab") return;

      const list = getFocusable(root);
      if (list.length === 0) return;

      const first = list[0];
      const last = list[list.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (current === first || !root.contains(current)) {
          e.preventDefault();
          last?.focus();
        }
      } else if (current === last || !root.contains(current)) {
        e.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      root.removeAttribute("tabindex");
      lastFocusRef.current?.focus?.();
    };
  }, [active, containerRef, onEscape]);
}
