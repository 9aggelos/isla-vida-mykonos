import { createFileRoute } from "@tanstack/react-router";
import { openCookieSettings } from "../components/CookieConsent";

const BASE_URL = "https://www.islavidajmk.com";
const TITLE = "Privacy & Cookie Policy | Isla Vida Mykonos";
const DESCRIPTION =
  "How Isla Vida Mykonos handles your personal data and cookies, and how to change your cookie choices at any time.";
const UPDATED = "6 December 2026";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${BASE_URL}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/privacy` }],
  }),
  component: PrivacyPage,
});

const cookies = [
  ["Essential", "Remembers your cookie choice (stored in your browser as “iv-consent”).", "Always on", "Until you clear it"],
  ["Analytics", "Google Analytics, through Google Tag Manager: anonymous statistics on which pages are visited and how.", "With your consent in the EU, UK and Switzerland; on by default elsewhere", "Up to 14 months"],
  ["Marketing", "Google Ads: measuring whether our ads lead to enquiries.", "With your consent in the EU, UK and Switzerland; on by default elsewhere", "Up to 13 months"],
];

function PrivacyPage() {
  const h2 = "mt-12 font-display text-2xl font-semibold text-foreground sm:text-3xl";
  const p = "mt-4 leading-relaxed text-muted-foreground";
  return (
    <div className="bg-background">
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">Privacy & cookie policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: {UPDATED}</p>

        <h2 className={h2}>Who we are</h2>
        <p className={p}>
          Isla Vida Mykonos provides private transfers, chauffeur and concierge services in Mykonos 846 00, Greece.
          For anything about your data, write to{" "}
          <a href="mailto:info@islavidajmk.com" className="font-medium text-foreground underline">
            info@islavidajmk.com
          </a>{" "}
          or message us on WhatsApp at +30 694 804 1931.
        </p>

        <h2 className={h2}>What we collect and why</h2>
        <p className={p}>
          When you request a booking, you send us your details yourself by WhatsApp or email: your name, mobile
          number, email if you add it, and your trip details such as dates, pickup points, flight or ferry number and
          number of guests. Our booking form does not store anything on this website; it simply opens WhatsApp or
          your email app with your message written out.
        </p>
        <p className={p}>
          We use these details only to reply, arrange and carry out your booking, and to keep the records the law
          requires. We never sell your data. We share only what is needed with the people who deliver your service,
          for example your driver, a villa or a venue you asked us to book.
        </p>

        <h2 className={h2}>Cookies</h2>
        <p className={p}>
          Essential cookies are always on. If you visit from the European Union, the European Economic Area, the
          United Kingdom or Switzerland, analytics and marketing cookies are used only if you allow them in our
          cookie banner; until you choose, Google tags run in a restricted mode that sets no analytics or
          advertising cookies. Visitors from other countries have analytics and marketing cookies on by default
          and can switch them off at any time with the button below or the “Cookie settings” link at the bottom of
          every page.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-navy-muted/40 text-foreground">
              <tr>
                <th className="p-3 font-semibold">Type</th>
                <th className="p-3 font-semibold">What it does</th>
                <th className="p-3 font-semibold">When</th>
                <th className="p-3 font-semibold">Kept for</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {cookies.map(([type, what, when, kept]) => (
                <tr key={type} className="border-t border-border align-top">
                  <td className="p-3 font-medium text-foreground">{type}</td>
                  <td className="p-3">{what}</td>
                  <td className="p-3">{when}</td>
                  <td className="p-3">{kept}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={p}>
          We also use Vercel Web Analytics, which counts visits anonymously without cookies.
        </p>
        <button
          type="button"
          onClick={openCookieSettings}
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          Change my cookie settings
        </button>

        <h2 className={h2}>Services we use</h2>
        <p className={p}>
          Our website is hosted by Vercel. We use Google (Tag Manager, Analytics and Ads) and WhatsApp (Meta) to
          communicate with you. These providers may process data outside the European Union under the safeguards
          required by the GDPR.
        </p>

        <h2 className={h2}>Your rights</h2>
        <p className={p}>
          Under the GDPR you can ask to see, correct or delete your personal data, object to or limit how we use it,
          and withdraw your consent at any time. Just write to us at the email above. You can also complain to the
          Hellenic Data Protection Authority (www.dpa.gr).
        </p>
      </article>
    </div>
  );
}
