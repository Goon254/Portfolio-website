import Link from "next/link";
import { findItem, growthRows, items, money, price, type Item, type ItemId } from "@/lib/catalog";

/** The box every page leads back to. Works without JavaScript. */
export function AddressForm({ id = "address", note = true }: { id?: string; note?: boolean }) {
  return (
    <form className="address" action="/inspect" method="get">
      <label htmlFor={id}>Your website address</label>
      <div className="address-row">
        <input id={id} name="url" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder="yourbusiness.com" required maxLength={300} />
        <button className="button" type="submit">Inspect my website</button>
      </div>
      {note && <p className="address-note">Free. No account and no card.</p>}
    </form>
  );
}

export function InspectBand({ title = "See what your website is missing" }: { title?: string }) {
  return (
    <section className="section band">
      <div className="wrap split">
        <div className="stack">
          <h2>{title}</h2>
          <p>We check up to five pages and show the three problems worth fixing first.</p>
        </div>
        <AddressForm id="address-end" />
      </div>
    </section>
  );
}

/** Pay now for checkout items, or start a conversation for the rest. */
export function BuyButton({ id, line = false, label }: { id: ItemId; line?: boolean; label?: string }) {
  const item = findItem(id)!;
  const style = `button${line ? " line" : ""}`;
  if (item.buy === "enquire") return <Link className={style} href={`/contact?about=${id}`}>{label ?? item.action}</Link>;
  return (
    <form action="/api/checkout" method="post">
      <input type="hidden" name="item" value={id} />
      <button className={style} type="submit">{label ?? item.action}</button>
    </form>
  );
}

const plans = ["starter", "growth", "pro"] as const;
const planName = { starter: "Starter", growth: "Growth", pro: "Pro" };

export function GrowthPlans() {
  return (
    <div>
      <div className="only-wide">
        <table className="plans">
          <caption>What you get each month. Cancel online at any time.</caption>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Included</span></th>
              {plans.map((id) => (
                <th scope="col" key={id}>{planName[id]}<span className="amount">{money(items[id].amount)}</span></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {growthRows.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {cells.map((cell, i) => <td key={i} className={cell === "None" ? "none" : undefined}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><td />{plans.map((id) => <td key={id}><BuyButton id={id} line={id !== "growth"} /></td>)}</tr>
          </tfoot>
        </table>
      </div>
      <div className="only-narrow plan-list">
        {plans.map((id, column) => (
          <section key={id} aria-labelledby={`plan-${id}`}>
            <div>
              <h3 id={`plan-${id}`}>{planName[id]}</h3>
              <p className="amount">{price(items[id])}</p>
            </div>
            <dl>
              {growthRows.filter((row) => row[column + 1] !== "None").map((row) => (
                <div key={row[0]}><dt>{row[0]}</dt><dd>{row[column + 1]}</dd></div>
              ))}
            </dl>
            <BuyButton id={id} />
          </section>
        ))}
      </div>
    </div>
  );
}

export function OfferLine({ item, children }: { item: Item; children?: React.ReactNode }) {
  return (
    <li>
      <div className="stack" style={{ gap: ".35rem" }}>
        <h3>{item.name}</h3>
        <p className="amount">{price(item)}</p>
      </div>
      <p>{children ?? item.summary}</p>
      <BuyButton id={item.id as ItemId} line />
    </li>
  );
}

export function Faq({ list }: { list: [string, string][] }) {
  return (
    <div className="faq">
      {list.map(([question, answer]) => (
        <details key={question}><summary>{question}</summary><p>{answer}</p></details>
      ))}
    </div>
  );
}
