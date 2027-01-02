import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TopBarFill } from "@/components/TopBarFill";
import { assets, box, u, url } from "@/lib";

// The same header on every page. The name is the way home. The name, the two
// links and "DESIGNER & CREATIVE" stay at the top of the window while the page
// scrolls; the light / dark switch scrolls away with the page. The three pieces
// of text share one centre line, LINE, the middle of the name's capitals.
const LINE = 37;
// In Work Sans at the .ws line height, the middle of a capital letter is 0.59
// of the font size below the top of its line.
const top = (size: number) => LINE - size * 0.59;
export function Header() {
  const name = assets.name;
  return (
    <header className="site-header">
      <div className="topbar">
      <TopBarFill />
      <Link href="/" aria-label="Shruchi Jaiswal, home" className="abs" style={box(name.x, name.y, name.w, name.h)}>
        <span aria-hidden className="ink-mask" style={{ inset: 0, backgroundColor: "var(--ink)", ["--src" as string]: `url(${url(name.src)})` }} />
      </Link>
      <nav aria-label="Main">
        <Link href="/work" className="ws nav-link" style={{ ...box(641, top(13)), fontSize: u(13) }}>WORK</Link>
        <Link href="/contact" className="ws nav-link" style={{ ...box(749, top(13)), fontSize: u(13) }}>CONTACT</Link>
      </nav>
      <p className="ws nowrap" style={{ ...box(1266, top(15)), fontSize: u(15), fontWeight: 500, color: "var(--gold)" }}>DESIGNER &amp; CREATIVE</p>
      </div>
      <ThemeToggle />
    </header>
  );
}
