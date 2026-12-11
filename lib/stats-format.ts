export function formatNumber(n: number | null | undefined, fallback = "—"): string {
  if (n == null) return fallback;
  return n.toLocaleString();
}

export function abbreviateNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
  return String(n);
}

export const formatStat = formatNumber;

export const STAT_FALLBACKS = {
  guilds: "260k+",
  moderations: "2.1M+",
  members: "250M+",
  last7dModerations: "100k+",
  last7dEngagedGuilds: "20k+",
  githubStars: "375+",
} as const;
