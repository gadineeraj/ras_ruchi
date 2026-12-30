import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import { MotifCursor } from "@/components/MotifCursor";
import "./globals.css";

// Body type from the Figma file. The display face, LT Remark, is exported from
// Figma as outlines (see scripts/build-assets.mjs), so no font file is shipped.
const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Shruchi Jaiswal, Designer & Creative", template: "%s · Shruchi Jaiswal" },
  description:
    "A textile-led practice spanning apparel, home, craft and creative direction. The work of Shruchi Jaiswal.",
};

// Runs before first paint so a saved dark choice never flashes light.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={workSans.variable} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* Browser extensions (Grammarly and the like) add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        {children}
        <MotifCursor />
      </body>
    </html>
  );
}
