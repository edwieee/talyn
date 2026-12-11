import localFont from "next/font/local";
import styles from "./landing-hero.module.css";

const wordmark = localFont({
  src: "./fonts/InstrumentSerif-Regular.ttf",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export function LandingHero() {
  return (
    <header className={styles.hero}>
      <div className={styles.content}>
        <h1 className={wordmark.className}>Talyn.</h1>
        <p className={styles.tagline}>Curated AI engineering roles.</p>
        <p className={styles.description}>
          Discover engineering roles building AI applications, agents, and language models.
          Search openings from AI teams and apply directly with the company.
        </p>
        <a className={styles.action} href="#jobs">Browse roles</a>
      </div>
    </header>
  );
}
