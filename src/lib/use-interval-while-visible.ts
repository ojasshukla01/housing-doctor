/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/use-interval-while-visible
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { useEffect, useRef } from "react";

/**
 * Polls on an interval only while the document tab is visible (Page Visibility API).
 */
export function useIntervalWhileVisible(callback: () => void, intervalMs: number): void {
  const cbRef = useRef(callback);

  useEffect(() => {
    cbRef.current = callback;
  }, [callback]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;

    function startIfVisible() {
      if (typeof document === "undefined") return;
      if (document.visibilityState !== "visible") return;
      if (timer !== undefined) return;
      timer = setInterval(() => {
        cbRef.current();
      }, intervalMs);
    }

    function stop() {
      if (timer !== undefined) {
        clearInterval(timer);
        timer = undefined;
      }
    }

    function onVisibility() {
      if (document.visibilityState === "visible") {
        startIfVisible();
      } else {
        stop();
      }
    }

    startIfVisible();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [intervalMs]);
}
