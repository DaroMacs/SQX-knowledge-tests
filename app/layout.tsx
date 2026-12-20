import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import { tests } from "@/data/tests";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evaluaciones",
  description: "Tests de práctica con evaluación y retroalimentación.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const items = tests.map((t) => ({
    slug: t.slug,
    title: t.title,
    count: t.questions.length,
  }));

  return (
    <html lang="es">
      <body>
        <div className="shell">
          <Sidebar items={items} />
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
