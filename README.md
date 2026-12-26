# Company website

Sales site with a free website inspection, Stripe payments and a page for each service.
Built with Next.js, TypeScript and plain CSS.

## Launch steps

### 1. Company details

Edit `lib/site.ts`: name, legal name, postal address, email, WhatsApp and booking link.
Set `nameIsFinal` to `true` when the name is chosen. Empty fields stay hidden.

### 2. Domain

In Vercel, open the project, then **Settings > Domains**, and add your domain.
Then add this under **Settings > Environment Variables**:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` |

Google is blocked from the site until this is set.

### 3. Stripe

Do this in test mode first.

1. Copy the secret key into `STRIPE_SECRET_KEY`.
2. Under **Webhooks**, add the endpoint `https://yourdomain.com/api/stripe` with these events:
   - `checkout.session.completed`
   - `checkout.session.async_payment_succeeded`
   - `checkout.session.async_payment_failed`
   - `invoice.payment_failed`
   - `customer.subscription.deleted`
3. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
4. Under **Settings > Billing > Customer portal**, allow customers to cancel at the end of the period and update their card.
   Turn on the login link and copy it into `STRIPE_PORTAL_LOGIN_URL`.
5. Turn on customer emails for successful payments and failed payments.

Products and prices are created in Stripe the first time someone buys. Prices come from `lib/catalog.ts`.

### 4. Email

Create a [Resend](https://resend.com) account and verify your domain. Then add:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | Your key |
| `EMAIL_FROM` | An address on your domain, such as `hello@yourdomain.com` |
| `OWNER_EMAIL` | Where you want to receive messages and sale notices |

### 5. Redeploy and test

Environment variables apply only after a new deployment.

1. Buy the $19 report with Stripe's test card `4242 4242 4242 4242`.
2. Check that the sale email arrives and the thank-you page opens.
3. Start a monthly plan, then cancel it from `/account`.
4. Send yourself a message from `/contact`.
5. Replace the test keys with live keys, add the live webhook and login link, then redeploy.

Run `npm run check:launch` to see what is still missing. It reads `.env.local` on your computer.

Have a lawyer read the pages in `app/(policies)` before you take real payments.

## Delivering an order

**Full report, $19:**

```
npm run report -- customer.com competitor1.com competitor2.com competitor3.com
```

This saves a page in `reports/`. Read it, correct anything that looks wrong, print it to PDF and email it.
To take the $19 off a first month, create a one-use promotion code in Stripe and include it in that email.

**Monthly plans** are delivered by hand for now. The sale email lists what the customer was promised.

## Where things are

| Change | File |
| --- | --- |
| Name, contact details, reply times | `lib/site.ts` |
| Prices and what each plan includes | `lib/catalog.ts` |
| Case studies | `lib/work.ts` |
| Articles | `lib/posts.tsx` |
| Inspection checks and wording | `lib/inspect/rules.ts` |
| Colors, type and layout | `app/globals.css` |
| Pages | `app/`, one folder for each address |

Some prices also appear in page text. After a price change, search the `app` folder for the old amount.

## Run it on your computer

Needs Node 22.18 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm test
npm run typecheck
npm run build
```

## Limits to know about

- Free inspections are limited to three a day per visitor. Without the optional Upstash keys, each server counts separately.
- Websites that block automated checks or build their pages in the browser can't be scored. The site says so and asks the visitor to contact you.
- There are no customer accounts or database yet. Stripe holds customers and payments, and your inbox holds messages.

The earlier portfolio is saved in the `portfolio-final` branch.
