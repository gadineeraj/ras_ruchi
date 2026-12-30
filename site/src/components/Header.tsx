import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { assets, box, u, url } from "@/lib";

// The same header on every page. The name is the way home.
export function Header() {
  const name = assets.name;
  return (
    <header>
      <Link href="/" aria-label="Shruchi Jaiswal, home" className="abs" style={box(name.x, name.y, name.w, name.h)}>
        <span aria-hidden className="ink-mask" style={{ inset: 0, backgroundColor: "var(--ink)", ["--src" as string]: `url(${url(name.src)})` }} />
      </Link>
      <nav aria-label="Main">
        <Link href="/work" className="ws nav-link" style={{ ...box(641, 27), fontSize: u(13) }}>WORK</Link>
        <Link href="/contact" className="ws nav-link" style={{ ...box(749, 27), fontSize: u(13) }}>CONTACT</Link>
      </nav>
      <p className="ws nowrap" style={{ ...box(1266, 27), fontSize: u(15), fontWeight: 500, color: "var(--gold)" }}>DESIGNER &amp; CREATIVE</p>
      <ThemeToggle />
    </header>
  );
}
