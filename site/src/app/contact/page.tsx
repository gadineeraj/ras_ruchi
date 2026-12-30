import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { u } from "@/lib";

export const metadata: Metadata = { title: "Contact" };

// Placeholder until the Contact page is designed in Figma.
export default function ContactPage() {
  return (
    <div className="frame">
      <div className="page" style={{ height: `max(100vh, ${u(700)})` }}>
        <Header />
        <main>
          <p className="ws nav-link wip" style={{ top: u(250), fontSize: u(13), color: "var(--gold)" }}>CONTACT</p>
          <h1 className="ws wip" style={{ top: u(300), fontSize: u(40), fontWeight: 400, color: "var(--ink-strong)" }}>This page is a work in progress.</h1>
          <p className="ws wip" style={{ top: u(366), fontSize: u(18) }}>We’ll get back to you soon.</p>
          <p className="wip" style={{ top: u(440) }}>
            <Link href="/" className="ws" style={{ position: "static", fontSize: u(16), fontWeight: 500, color: "var(--gold)", borderBottom: `${u(1.5)} solid currentColor`, paddingBottom: u(4) }}>Back to home</Link>
          </p>
        </main>
      </div>
    </div>
  );
}
