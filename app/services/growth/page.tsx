import type { Metadata } from "next";
import { GrowthPlans, InspectBand } from "@/components/ui";
import { QuestionsScene } from "@/components/scenes";

export const metadata: Metadata = {
  title: "Monthly search growth plans",
  description: "Articles, page improvements and a monthly report from $49 a month. You approve everything before it’s published.",
  alternates: { canonical: "/services/growth" },
};

export default function Growth() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-split">
          <div className="hero-grid">
          <h1>Show up when customers search</h1>
          <p className="lede">People ask Google before they ask you. Each month we answer more of their questions on your website and fix what holds your pages back.</p>
          <div className="actions"><a className="button" href="#plans">See the plans</a></div>
          </div>
          <QuestionsScene />
        </div>
      </section>
      <section className="section mist">
        <div className="wrap split">
          <div className="stack">
            <h2>One month of work</h2>
            <p>AI helps with research and first drafts. People make the decisions, and one of them is you.</p>
          </div>
          <ol className="steps">
            <li><div><h3>We find the questions</h3><p>What your customers type into Google, and which questions your website doesn’t answer.</p></div></li>
            <li><div><h3>You choose the topics</h3><p>We propose a list. Approve it, or swap a topic you know matters more.</p></div></li>
            <li><div><h3>We write from your facts</h3><p>Your prices, your photos and your experience. No invented claims.</p></div></li>
            <li><div><h3>You approve each article</h3><p>Edit it or say no. Nothing goes out without your yes.</p></div></li>
            <li><div><h3>We publish and report</h3><p>You get a plain summary: what we did, what changed and what comes next.</p></div></li>
          </ol>
        </div>
      </section>
      <section className="section" id="plans">
        <div className="wrap">
          <div className="head"><h2>Choose a plan</h2></div>
          <GrowthPlans />
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="stack">
            <h2>Why not an article every day?</h2>
            <p>Google’s spam rules target sites that publish large amounts of content with little value. A few articles built on what you know are safer and more useful to customers.</p>
          </div>
          <div className="stack">
            <h2>When will it work?</h2>
            <p>Search growth often takes months, and no one controls Google. Your report starts with the work done and early signs, such as how often your pages appear in search.</p>
          </div>
        </div>
      </section>
      <InspectBand title="See where you stand today" />
    </>
  );
}
