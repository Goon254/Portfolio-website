import type { Metadata } from "next";
import Link from "next/link";
import { InspectBand } from "@/components/ui";
import { postDate, posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Advice for business owners",
  description: "Short, practical advice on websites and search that you can use without hiring anyone.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head"><h1>Advice you can use yourself</h1><p className="lede">Short and practical. No technical knowledge needed.</p></div>
          <ul className="lines">
            {posts.map((p) => <li key={p.slug}><h2 style={{ fontSize: "1.35rem" }}><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p>{p.summary}</p><time className="quiet" dateTime={p.date}>{postDate(p.date)}</time></li>)}
          </ul>
        </div>
      </section>
      <InspectBand />
    </>
  );
}
