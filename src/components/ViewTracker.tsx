"use client";

import { useEffect } from "react";

/**
 * Records a view on open. Skips the creator's own first view (arrives with
 * ?from=gen) and then cleans the URL so the shareable link stays tidy.
 */
export function ViewTracker({ id }: { id: string }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("from") === "gen") {
      params.delete("from");
      const qs = params.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
      return;
    }
    fetch("/api/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    }).catch(() => {});
  }, [id]);
  return null;
}
