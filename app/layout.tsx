import Sidebar from "@/components/Sidebar";
import { tests } from "@/data/tests";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SQX knowledge tests",
  description: "Tests de práctica con evaluación y retroalimentación.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
