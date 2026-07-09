import type { ReactNode } from "react";
import type { Stats } from "../types";

interface Props {
  stats: Stats | null;
  loading: boolean;
}

const icons: Record<string, ReactNode> = {
  user: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" strokeLinecap="round" />
    </svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 2h8l4 4v16H6z" strokeLinejoin="round" />
      <path d="M14 2v4h4M9 12h6M9 16h6" strokeLinecap="round" />
    </svg>
  ),
  review: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1" strokeLinecap="round" />
      <path d="M16 5.2A3.2 3.2 0 0 1 18 11M21 20v-1a5 5 0 0 0-3-4.6" strokeLinecap="round" />
    </svg>
  ),
  archive: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="4" width="18" height="4" rx="1" />
      <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" strokeLinecap="round" />
    </svg>
  ),
};

export function StatsCards({ stats, loading }: Props) {
  const cards = [
    { label: "Names today", value: stats?.people_last_24h, accent: true, tone: "brand", icon: "user" },
    { label: "Articles today", value: stats?.articles_last_24h, tone: "teal", icon: "doc" },
    { label: "Pending review", value: stats?.pending_review, tone: "amber", icon: "review" },
    { label: "Total people", value: stats?.total_people, tone: "violet", icon: "users" },
    { label: "Total articles", value: stats?.total_articles, tone: "slate", icon: "archive" },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`stat-card stat-card--${card.tone}${card.accent ? " stat-card--accent" : ""}`}
        >
          <div className="stat-head">
            <span className="stat-label">{card.label}</span>
            <span className="stat-icon">{icons[card.icon]}</span>
          </div>
          <span className="stat-value">{loading ? "…" : (card.value ?? 0)}</span>
        </div>
      ))}
    </div>
  );
}
