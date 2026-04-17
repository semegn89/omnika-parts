"use client";

import { Suspense } from "react";
import { usePageViewAnalytics } from "@/hooks/use-analytics";

function PageViewInner() {
  usePageViewAnalytics();
  return null;
}

export function AnalyticsClient() {
  return (
    <Suspense fallback={null}>
      <PageViewInner />
    </Suspense>
  );
}
