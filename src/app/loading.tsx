import { LandingHero } from "@/components/landing-hero";

export default function Loading() {
  return (
    <>
      <a className="skip-link" href="#jobs">Skip to jobs</a>
      <main>
        <LandingHero />
        <div id="jobs" className="page-container listings-container" tabIndex={-1}>
          <section className="loading-board" role="status">
            <span className="loading-dot" /> Finding the latest AI engineering roles…
          </section>
        </div>
      </main>
    </>
  );
}
