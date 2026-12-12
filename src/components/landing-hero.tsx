import Link from "next/link";
import { Icon } from "./icon";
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
        <Link className={styles.action} href="/roles" prefetch={false}>
          Browse roles <Icon name="right" />
        </Link>
      </div>
    </header>
  );
}
