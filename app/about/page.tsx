import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InspectBand } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.founder} is a software engineer who ran his own food business online. He builds websites and systems for African-owned businesses.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="section">
        <div className="wrap split wide-left">
          <div className="stack">
            <h1>I built it for my own business first</h1>
            <div className="prose">
              <p className="lede">I’m {site.founder}. I moved from Kenya to New Hampshire, studied computer science and started selling chapati and mandazi from my kitchen.</p>
              <p>I built the ordering system myself. The first weekend sold more than I was ready to cook. I learned more from that weekend than from any class.</p>
              <p>Then a ministry in Kenya asked me to build its website. After that I built Diaspora Link, an app for people living abroad, which is now on both app stores.</p>
              <p>I started this company because good African-owned businesses are hard to find online. Their food, trips and services are excellent. Their websites often don’t show it.</p>
            </div>
          </div>
          <Image className="portrait" src="/founder.jpg" alt={`${site.founder} holding grilled meat and roasted maize`} width={900} height={1200} sizes="(min-width: 860px) 26rem, 90vw" priority />
        </div>
      </section>
      <section className="section mist">
        <div className="wrap split">
          <h2>What you can hold us to</h2>
          <ul className="ticks">
            <li>You know the price before you agree to anything.</li>
            <li>You approve every article and every email.</li>
            <li>You own your website, words, photos and domain.</li>
            <li>We tell you when something isn’t worth paying for.</li>
            <li>We never promise a place on Google.</li>
            <li>We reply within {site.replyTime}.</li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2>Background</h2>
          <dl className="facts">
            <div><dt>Education</dt><dd>BS in Computer Science, Southern New Hampshire University, 2025</dd></div>
            <div><dt>Recognition</dt><dd>First place, SETA Challenge Cup, 2024, in a team of three</dd></div>
            <div><dt>Other work</dt><dd>Reviews the quality of AI answers for leading AI models</dd></div>
            <div><dt>Based in</dt><dd>{site.city}</dd></div>
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack"><h2>Where we use AI, and where we don’t</h2><div className="prose"><p>AI helps us research, sort and write first drafts. That is part of why our prices are low. It doesn’t decide what your business says. A person checks the work, and nothing is published or sent without your approval.</p><p><Link href="/work">See what we’ve built</Link></p></div></div>
      </section>
      <InspectBand />
    </>
  );
}
