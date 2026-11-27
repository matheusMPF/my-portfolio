"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useEffect } from "react";

export function GoogleAnalyticsEvents() {
  useEffect(() => {
    function trackClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target : null;
      const trackedElement = target?.closest<HTMLElement>("[data-ga-event]");
      const eventName = trackedElement?.dataset.gaEvent;

      if (!trackedElement || !eventName) return;

      const link =
        trackedElement instanceof HTMLAnchorElement ? trackedElement : null;

      sendGAEvent("event", eventName, {
        event_label: trackedElement.dataset.gaLabel,
        link_url: link?.href,
      });
    }

    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, []);

  return null;
}
