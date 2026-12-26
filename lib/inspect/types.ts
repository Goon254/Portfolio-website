export const areas = {
  google: { name: "Can Google read it", weight: 25 },
  speed: { name: "Speed and phones", weight: 20 },
  content: { name: "Content", weight: 20 },
  customers: { name: "Turning visitors into customers", weight: 20 },
  trust: { name: "Trust and local presence", weight: 15 },
} as const;

export type AreaId = keyof typeof areas;
export type Status = "pass" | "partly" | "fail" | "not-checked";

export type Finding = {
  id: string;
  area: AreaId;
  status: Status;
  /** What we found, stated as a fact. */
  title: string;
  /** What on the page shows it. */
  evidence: string;
  page: string;
  why: string;
  fix: string;
  /** 1 low to 3 high. */
  effect: 1 | 2 | 3;
  effort: 1 | 2 | 3;
};

export type Report = {
  address: string;
  checkedAt: string;
  pages: string[];
  score: number;
  areaScores: { id: AreaId; score: number; outOf: number }[];
  findings: Finding[];
  /** True when the page is built in the browser, so its content couldn’t be read or scored. */
  limited?: boolean;
};

export const problems = (report: Report) => report.findings.filter((f) => f.status === "fail" || f.status === "partly");
