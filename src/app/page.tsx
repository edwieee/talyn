import { connection } from "next/server";
import { LandingHero } from "@/components/landing-hero";
import { JobBoard } from "@/components/job-board";
import { getJobs } from "@/lib/feeds";

export const maxDuration = 60;

export default async function Home() {
  await connection();
  const data = await getJobs();
  return <>
    <a className="skip-link" href="#jobs">Skip to jobs</a>
    <main>
      <LandingHero />
      <div id="jobs" className="page-container listings-container" tabIndex={-1}>
        <JobBoard data={data} now={new Date().toISOString()} />
      </div>
    </main>
    <footer className="site-footer"><div className="page-container footer-content">
      <span>AI Engineering Jobs</span>
      <span>{data.updatedAt ? <>Last updated: <time dateTime={data.updatedAt}>{new Date(data.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time></> : "Awaiting company feeds"}</span>
    </div></footer>
  </>;
}
