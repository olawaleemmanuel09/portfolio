"use client";

import { Analytics } from "@vercel/analytics/next";
import { filterAnalyticsEvent } from "@/lib/analytics-filter";

export default function PortfolioAnalytics() {
  return <Analytics mode="production" beforeSend={filterAnalyticsEvent} />;
}
