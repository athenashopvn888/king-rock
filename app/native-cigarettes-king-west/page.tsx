import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import SafeImage from "../components/SafeImage";
import CigaretteSeasonalNotice from "../components/CigaretteSeasonalNotice";
import { getCigaretteSnapshot, toPublicCigaretteState } from "../lib/cigaretteFeed";
import { SHOW_CIGARETTES, VAPE_PAGE } from "../lib/cigaretteGate";
import { getLiveMenu } from "../lib/liveMenu";
import { getItemPriceDisplay } from "../lib/itemPricing";
import { STORE_NAP } from "../lib/storeNap";
import { DELIVERY_HOURS_LABEL } from "../lib/pillarPages";
import styles from "./page.module.css";

const PATH = "/native-cigarettes-king-west";
const CANONICAL = `${STORE_NAP.origin}${PATH}`;
const TITLE = "Native Cigarettes & Native Smokes King West & Liberty Village | King Rock Cannabis";
const DESCRIPTION =
  "Native cigarettes and native smokes in sealed packs and cartons at King Rock Cannabis, 1220b King St W, King West and Liberty Village. Adults 19+. Open 24 hours.";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const FAQS = [
  {
    q: "Does King Rock sell loose or single cigarettes in King West?",
    a: "No. King Rock Cannabis sells cigarettes strictly in sealed packs and cartons. Loose or single cigarettes are not sold. Adults 19+ need valid government photo ID.",
  },
  {
    q: "Is King Rock open 24 hours for packs and cartons at 1220b King St W?",
    a: "Yes. The walk-in counter at 1220b King St W, Toronto, ON M6K 1G4 is open 24 hours daily. Adults 19+ must bring valid government photo ID.",
  },
  {
    q: "How can I check live cigarette stock and prices near Liberty Village?",
    a: "Use the live cigarette product cards on this page, or open the cigarette menu at /items/cigarettes. Names and prices come from the store's current live feed. Call +1 (437) 780-9691 or ask staff at 1220b King St W when one exact pack or carton matters.",
  },
  {
    q: "Do I need ID to buy native cigarettes in King West or Liberty Village?",
    a: "Yes. King Rock Cannabis is for adults 19+ with valid government photo ID. Bring ID for a walk-in visit at 1220b King St W.",
  },
  {
    q: "Can I walk in from King West or Liberty Village, and is delivery available?",
    a: `Yes. Walk in at 1220b King St W, unit B on the King Street West frontage near King St W and Dufferin St / Liberty Village. The counter is open 24 hours daily. Neighbourhood cannabis delivery is a separate path listed ${DELIVERY_HOURS_LABEL}; the dispatcher confirms whether an address is in range. Cigarette delivery, when offered, is confirmed with staff. Adults 19+ with valid government photo ID.`,
  },
] as const;

function isCigaretteCategory(category: string | undefined): boolean {
  const value = String(category || "").trim().toUpperCase();
  return value === "CIGARETTES" || value === "CIGARETTE";
}

export default async function NativeCigarettesKingWestPage() {
  if (!toPublicCigaretteState(await getCigaretteSnapshot()).web) redirect("/items/vapes");
  if (!SHOW_CIGARETTES) redirect(VAPE_PAGE);

  const { items } = await getLiveMenu();
  const cigarettes = items.filter((item) => isCigaretteCategory(item.category));
  const nap = STORE_NAP;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: nap.origin },
          { "@type": "ListItem", position: 2, name: "Native Cigarettes King West", item: CANONICAL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <main className={styles.main}>
      <JsonLd data={jsonLd} />
      <Navbar />
      <CigaretteSeasonalNotice sticky />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Native Cigarettes King West</span>
          </nav>
          <p className={styles.eyebrow}>King West & Dufferin · Liberty Village · Adults 19+</p>
          <h1 className={styles.heroTitle}>Native Cigarettes & Native Smokes in King West & Liberty Village</h1>
          <p className={styles.heroLead}>
            King Rock Cannabis at {nap.streetAddress} (near King St W & Dufferin St / Liberty Village) lists native
            cigarettes and native smokes for adults 19+ with valid government photo ID. The walk-in is open 24 hours
            daily. Cigarettes are sold strictly in sealed packs and cartons — no loose/single cigarettes.
          </p>
          <div className={styles.napCard}>
            <strong>{nap.name}</strong>
            <p>
              {nap.streetAddress}
              <br />
              {nap.addressLocality}, {nap.addressRegion} {nap.postalCode}
            </p>
            <p>
              <a href={`tel:${nap.phoneIntl}`}>{nap.phoneDisplay}</a>
            </p>
            <p>{nap.hoursLabel}</p>
            <p>
              {nap.intersection}. {nap.unitNote}. {nap.ageLine}.
            </p>
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.section} aria-labelledby="live-cigarettes-heading">
          <h2 id="live-cigarettes-heading">Live cigarette listings</h2>
          <p>
            Names, photos, and prices below come from King Rock&apos;s current live menu. Packs and cartons only. A
            listed item can sell before you arrive.
          </p>
          {cigarettes.length > 0 ? (
            <div className={styles.grid}>
              {cigarettes.map((item) => {
                const price = getItemPriceDisplay(item.price, item.sku);
                return (
                  <Link key={item.sku} href={`/item/${item.slug}`} className={styles.card}>
                    <div className={styles.cardMedia}>
                      {item.image ? (
                        <SafeImage src={item.image} alt={item.name} loading="lazy" className={styles.cardImg} />
                      ) : (
                        <div className={styles.cardPlaceholder}>{item.name[0]}</div>
                      )}
                    </div>
                    <div className={styles.cardBody}>
                      <h3 className={styles.cardName}>{item.name}</h3>
                      <p className={styles.cardPrice}>{price.display || "Ask staff for the current price"}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className={styles.fallback}>
              The live cigarette feed is empty right now. Open the{" "}
              <Link href="/items/cigarettes">cigarette menu</Link> or call{" "}
              <a href={`tel:${nap.phoneIntl}`}>{nap.phoneDisplay}</a> to confirm current packs and cartons.
            </p>
          )}
        </section>

        <section className={styles.section} aria-labelledby="packs-visit-heading">
          <h2 id="packs-visit-heading">Packs & cartons + local visit details</h2>
          <p>
            King Rock Cannabis sells cigarettes strictly as sealed packs and cartons. Loose or single cigarettes are
            not sold. Walk in at {nap.addressLine}. Hours: {nap.hoursLabel}. Call{" "}
            <a href={`tel:${nap.phoneIntl}`}>{nap.phoneDisplay}</a>.
          </p>
          <p>
            The shop sits on King Street West at the Dufferin / Atlantic pinch, a short hop from Liberty Village.
            From Liberty Village, walk south on Atlantic Avenue across the pedestrian bridge over the rail corridor,
            then continue to King. Look for unit B on the 1220 King Street West frontage. Adults 19+ with valid
            government photo ID.
          </p>
          <p>
            Walk-in at {nap.streetAddress} stays open 24 hours daily. Neighbourhood cannabis delivery is a separate
            path listed {DELIVERY_HOURS_LABEL} for King West and Liberty Village; the dispatcher confirms the
            address. Cigarette delivery, when offered, is confirmed with staff — overnight walk-in is not overnight
            delivery.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="related-heading">
          <h2 id="related-heading">Related King Rock pages</h2>
          <div className={styles.relatedGrid}>
            <Link href="/items/cigarettes" className={styles.relatedCard}>
              <strong>Cigarette menu</strong>
              <small>Current cigarette category listings, packs and cartons.</small>
            </Link>
            <Link href="/resources/native-smokes" className={styles.relatedCard}>
              <strong>Native smokes</strong>
              <small>Brand and price notes for native smokes at King Rock.</small>
            </Link>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="faq-heading">
          <h2 id="faq-heading">King West & Liberty Village cigarette FAQ</h2>
          {FAQS.map((faq) => (
            <details key={faq.q} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>{faq.q}</summary>
              <p className={styles.faqAnswer}>{faq.a}</p>
            </details>
          ))}
        </section>
      </div>

      <Footer />
    </main>
  );
}
