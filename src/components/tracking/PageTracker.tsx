"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/tracking";

interface PageTrackerProps {
  event: "PageView" | "ViewContent";
}

export default function PageTracker({ event }: PageTrackerProps) {
  const hasTracked = useRef(false);

  useEffect(() => {
    if (hasTracked.current) return;

    trackEvent(event);
    hasTracked.current = true;
  }, [event]);

  return null;
}
