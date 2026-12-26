import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InspectBand } from "@/components/ui";
import { postDate, posts } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.summary, alternates: { canonical: `/blog/${slug}` }, openGraph: { type: "article", publishedTime: post.date } } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <>
      <article className="section">
        <div className="wrap">
          <div className="head"><h1>{post.title}</h1><p className="lede">{post.summary}</p><p className="quiet">{site.name}, <time dateTime={post.date}>{postDate(post.date)}</time></p></div>
          <div className="prose">{post.body}</div>
        </div>
      </article>
      <InspectBand />
    </>
  );
}
