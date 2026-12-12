import Link from "next/link";
import { Icon } from "@/components/icon";

export const metadata = { title: "AI engineering roles · Talyn" };

export default function RolesLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="page-container roles">
      <Link className="back-link" href="/"><Icon name="left" /> Talyn</Link>
      <h1>AI engineering roles</h1>
      {children}
    </main>
  );
}
