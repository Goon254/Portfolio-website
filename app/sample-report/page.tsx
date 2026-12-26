import type { Metadata } from "next";
import { Sheet } from "@/components/sheet";
import { BuyButton, InspectBand } from "@/components/ui";
import { sample, sampleTitle } from "@/lib/sample";

export const metadata: Metadata = {
  title: "Sample website report",
  description: "A real inspection of our founder’s old portfolio, with every problem, the proof and the fix.",
  alternates: { canonical: "/sample-report" },
};

export default function SampleReport() {
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <h1>Sample report</h1>
            <p className="lede">We inspected our founder’s old portfolio, the website this one replaced. These are the problems it had.</p>
            <p>We checked a saved copy, so connection security and server speed are not scored here. They are scored on a live website.</p>
          </div>
          <Sheet report={sample} title={sampleTitle}>
            <div className="actions"><BuyButton id="report" label="Get a full report for $19" /><span className="quiet">Yours also compares three competitors.</span></div>
          </Sheet>
        </div>
      </section>
      <InspectBand title="Now try your own" />
    </>
  );
}
