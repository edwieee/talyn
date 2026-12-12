"use client";

import { Icon } from "@/components/icon";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="page-container"><header className="error-header"><h1>A brief interruption.</h1><p>We couldn’t load the job board. Please try again.</p><button className="text-action error-retry" onClick={reset}>Try again <Icon name="refresh" /></button></header></main>;
}
