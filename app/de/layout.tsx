import type { ReactNode } from "react";

export default function GermanLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="de">
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="China Supply Radar — Ratgeber (RSS, Deutsch)"
          href="/de/feed.xml"
        />
      </head>
      {children}
    </div>
  );
}
