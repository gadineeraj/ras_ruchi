import Link from "next/link";
import { Header } from "@/components/Header";
import { MotifCycle } from "@/components/MotifCycle";
import { More, Outline, Photo } from "@/components/Outline";
import { Tray } from "@/components/Tray";
import { box, u } from "@/lib";

// The home page, placed layer for layer from the Figma frame "Website Home
// page". All numbers are design pixels on the 1461 x 6913 artboard.
const PAGE_HEIGHT = 6913;

const APPROACH =
  "Shruchi’s process is rooted in textiles, and moves fluidly across apparel, home, craft, objects and visual direction.\n\nShe works with colour, pattern, texture and material as starting points, developing them into collections, products and visual worlds.\n\nWith over five years of experience across design, development and production, she works through the full journey of an idea, from research, concept and material exploration to sampling, craft development, production and final presentation. Her experience spans textile and surface design, home furnishings, apparel, product development, collection building and creative direction, with an approach that brings together a sensitivity to material and craft with a clear understanding of how things are made, produced and experienced.";
// Character ranges Figma sets in Medium Italic.
const EMPHASIS = [[134, 158], [163, 171], [265, 303], [385, 493]];

function ApproachText() {
  const parts: React.ReactNode[] = [];
  let at = 0;
  EMPHASIS.forEach(([s, e], i) => {
    parts.push(APPROACH.slice(at, s));
    parts.push(<em key={i} style={{ fontWeight: 500 }}>{APPROACH.slice(s, e)}</em>);
    at = e;
  });
  parts.push(APPROACH.slice(at));
  return <p className="ws" style={{ ...box(890, 980, 423), fontSize: u(14) }}>{parts}</p>;
}

const STATS = [
  { x: 68, n: "stat1", value: "5+", label: "YEARS IN DESIGN", lx: 170 },
  { x: 398, n: "stat2", value: "7", label: "CRAFT CLUSTERS WORKED WITH", lx: 454 },
  { x: 728, n: "stat3", value: "10+", label: "SEASONAL COLLECTIONS", lx: 807 },
  { x: 1058, n: "stat4", value: "100+", label: "DESIGNS DEVELOPED", lx: 1150 },
];

export default function Home() {
  return (
    <div className="frame">
      <div className="page" style={{ height: u(PAGE_HEIGHT) }}>
        <Header />
        <main>
          {/* Hero */}
          <section aria-labelledby="hero-title">
            <h1 id="hero-title" className="sr-only">Shruchi Jaiswal, designer and creative</h1>
            <Photo name="hero" />
            <MotifCycle />
            <p className="ws" style={{ ...box(822, 197, 392), fontSize: u(18), color: "var(--gold)" }}>
              A textile-led practice spanning{"\n"}
              <span style={{ fontWeight: 500 }}>Apparel, Home, Craft and Creative direction.</span>
            </p>
            <blockquote>
              <p className="sr-only">To make it visible and tangible, we need light and material.</p>
              <Outline name="quoteLead" themed />
              <Outline name="heroWhite" />
              <Outline name="heroGold" />
              <footer className="ws nowrap" style={{ ...box(822, 606), fontSize: u(18), color: "var(--gold)" }}>-Anni Albers</footer>
            </blockquote>
          </section>

          {/* 01 / The Approach */}
          <section aria-labelledby="approach-title">
            <p className="ws nowrap" style={{ ...box(69, 896), fontSize: u(18) }}>01 / The Approach</p>
            <h2 id="approach-title" className="sr-only">A practice rooted in textiles, craft and creative leadership.</h2>
            <Outline name="approach" />
            <p className="ws nowrap" style={{ ...box(129, 1209), fontSize: u(17.5), fontWeight: 500, color: "var(--ink)" }}>
              Research-led | Craft-connected | Production-aware | Strategic
            </p>
            <ApproachText />
            <dl>
              {STATS.map((s) => (
                <div key={s.n}>
                  <span className="abs" style={{ ...box(s.x, 1335, 331, 250), border: `${u(1)} solid var(--gold)` }} />
                  <dd><span className="sr-only">{s.value}</span><Outline name={s.n} themed /></dd>
                  <dt className="ws nowrap" style={{ ...box(s.lx, 1514), fontSize: u(14), fontWeight: 500, color: "var(--ink)" }}>{s.label}</dt>
                </div>
              ))}
            </dl>
          </section>

          {/* 02 / Selected work: each band is one link to its place on the Work page. */}
          <section aria-labelledby="work-title">
            <h2 id="work-title" className="ws nowrap" style={{ ...box(69, 1743), fontSize: u(18) }}>02 / Selected work</h2>

            <Link href="/work" data-cursor="cursorAkaara" className="zone on-photo" style={{ top: u(1794), height: u(777) }}
              aria-label="Akaara, a collection of Ajrakh prints that gained nationwide popularity. View collection">
              <Photo name="akaara" dy={1794} className="lift" />
              <Outline name="akaaraTitle" dy={1794} />
              <Outline name="akaaraDesc" dy={1794} />
              <More label="View Collection" x={68} y={2475 - 1794} w={169} color="var(--cream)" weight={400} />
            </Link>

            {/* The strips of plain page above and below Daana keep Daana's cursor. */}
            <div aria-hidden data-cursor="cursorDaana" className="abs" style={box(0, 2571, 1461, 3654 - 2571)} />
            <Link href="/work" data-cursor="cursorDaana" className="zone" style={{ top: u(2700), height: u(830) }}
              aria-label="Daana, a handcrafted collection of Tangaliya bed set and hand knotted rugs. View collection">
              <Outline name="daanaDesc" dy={2700} />
              <Photo name="daanaBase" dy={2700} className="lift" />
              <Photo name="daanaTop" dy={2700} className="lift" />
              <Outline name="daanaGold" dy={2700} />
              <Outline name="daanaCream" dy={2700} />
              <More label="View Collection" x={1218} y={3477 - 2700} w={169} color="var(--gold)" />
            </Link>

            <Link href="/work" data-cursor="cursorTyd" className="zone on-photo" style={{ top: u(3654), height: u(769) }}
              aria-label="The Yellow Dwelling, defining the visual and product identity of an emerging home brand. View collection">
              <Photo name="tyd" dy={3654} className="lift" />
              <Outline name="tydThe" dy={3654} />
              <Outline name="tydYellow" dy={3654} />
              <Outline name="tydDwelling" dy={3654} />
              <Outline name="tydDesc" dy={3654} />
              <More label="View Collection" x={752} y={4350 - 3654} w={169} color="#fff" weight={600} rule={2} shadow={`0 ${u(4)} ${u(4)} rgba(0,0,0,0.42)`} />
            </Link>
          </section>

          {/* 03 / Crafts & Textile techniques */}
          <section aria-labelledby="craft-title">
            <h2 id="craft-title" className="ws nowrap" style={{ ...box(74, 4582), fontSize: u(18) }}>03 / Crafts &amp; Textile techniques worked with</h2>
            <Tray />
          </section>

          <Link href="/work" data-cursor="cursorAll" className="zone" style={{ top: u(5409), height: u(699) }} aria-label="All projects. View collection">
            <Photo name="allProjects" dy={5409} className="lift" />
            <Outline name="allWhite" dy={5409} />
            <Outline name="allBrown" dy={5409} />
            <More label="View Collection" x={1182} y={5691 - 5409} w={169} color="var(--brown)" />
            <span className="ws nowrap" style={{ ...box(1117, 6066 - 5409), fontSize: u(18), color: "var(--brown)" }}>Fabric construction</span>
          </Link>

          {/* The strip below All projects keeps its cursor until "Have an idea?" begins. */}
          <div aria-hidden data-cursor="cursorAll" className="abs" style={box(0, 6108, 1461, 6267 - 6108)} />

          {/* Have an idea? */}
          <section data-cursor="cursorCta" className="cta abs" style={{ ...box(0, 6267, 1461, 422), background: "var(--gold)" }}>
            <Link href="/contact" className="zone" style={{ top: 0, height: "100%" }} aria-label="Have an idea? Let’s make it happen. Get in touch">
              <Outline name="ctaTitle" dy={6267} />
              <Outline name="ctaSub" dy={6267} />
              <More label="Get in touch" x={1240} y={6547 - 6267} w={122} color="var(--cream)" />
            </Link>
          </section>
        </main>
        <footer className="abs" style={{ ...box(0, 6689, 1461, 224), background: "var(--footer)" }} />
      </div>
    </div>
  );
}
