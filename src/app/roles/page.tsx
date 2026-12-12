import { connection } from "next/server";
import { JobBoard } from "@/components/job-board";
import { getJobs } from "@/lib/feeds";

export const maxDuration = 60;

export default async function Roles() {
  await connection();
  const data = await getJobs();
  return <>
    <JobBoard data={data} now={new Date().toISOString()} />
    <footer className="site-footer"><div className="page-container footer-content">
      <span><a href="https://icons8.com/">Icons by Icons8</a></span>
      <span>{data.updatedAt ? <>Last updated: <time dateTime={data.updatedAt}>{new Date(data.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time></> : "Awaiting company feeds"}</span>
    </div></footer>
  </>;
}
