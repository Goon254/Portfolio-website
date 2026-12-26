import Image from "next/image";
import Link from "next/link";

export const appStore = "https://apps.apple.com/us/app/diaspora-link/id6753998480";
export const googlePlay = "https://play.google.com/store/apps/details?id=com.diasporalink";

const screens = [
  ["housing", "Diaspora Link: an apartment listing with price and photos"],
  ["jobs", "Diaspora Link: a job listing with location and pay"],
] as const;

/** Our own product, shown as proof. The background matches the app's own artwork. */
export function DiasporaFeature({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section className="diaspora">
      <div className="wrap diaspora-grid">
        <div className="stack">
          <Heading className="display">Diaspora Link is ours, from first sketch to app store</Heading>
          <p className="lede">Housing, jobs, free calls and savings groups for people living far from home. We designed it, built it and launched it on iPhone and Android.</p>
          <p>It speaks English, Swahili, Spanish, French and Lingala. We market it ourselves too, so we use our own advice.</p>
          <div className="actions">
            <Link className="button bright" href="/work/diaspora-link">See how we built it</Link>
          </div>
          <p className="store-links"><a href={appStore} rel="noopener">App Store</a><a href={googlePlay} rel="noopener">Google Play</a><a href="https://www.diaspora-link.com" rel="noopener">diaspora-link.com</a></p>
        </div>
        <div className="phones">
          {screens.map(([file, alt]) => <Image key={file} src={`/work/phone-${file}.webp`} alt={alt} width={442} height={755} sizes="(min-width: 960px) 19rem, 45vw" />)}
        </div>
      </div>
    </section>
  );
}
