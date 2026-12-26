import data from "@/content/sample-report.json";
import type { Report } from "@/lib/inspect/types";

/** Made with: npm run report -- <address> --json --local, on a copy of the old portfolio. */
export const sample = data as Report;
export const sampleTitle = "Sample: our founder’s old portfolio";
