"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="section"><div className="wrap stack">
      <h1>This page didn’t load</h1>
      <p className="lede">Try again. If you were paying, check your email for a receipt before paying twice.</p>
      <button className="button" type="button" onClick={() => reset()}>Try again</button>
    </div></section>
  );
}
