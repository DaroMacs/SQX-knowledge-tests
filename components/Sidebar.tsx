"use client";

import {
  readResults,
  RESULTS_EVENT,
  type StoredResult,
} from "@/components/results";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { slug: string; title: string; count: number };

export default function Sidebar({ items }: { items: Item[] }) {
  const pathname = usePathname();
  const [results, setResults] = useState<Record<string, StoredResult>>({});

  useEffect(() => {
    const sync = () => setResults(readResults());
    sync();
    window.addEventListener(RESULTS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(RESULTS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <aside className="sidebar">
      <Link href="/" className="brand">
        SQX knowledge tests
      </Link>

      <p className="sidebar-label">Tests</p>
      <nav>
        <ol className="test-list">
          {items.map((item, i) => {
            const active = pathname === `/tests/${item.slug}`;
            const last = results[item.slug];
            return (
              <li key={item.slug}>
                <Link
                  href={`/tests/${item.slug}`}
                  className={`test-link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span className="test-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="test-meta">
                    <span className="test-title">{item.title}</span>
                    <span className="test-sub">
                      {item.count} preguntas
                      {last ? ` · último ${last.score}/${last.total}` : ""}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
