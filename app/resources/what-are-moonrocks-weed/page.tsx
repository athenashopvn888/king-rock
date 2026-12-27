import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import styles from "./article.module.css";

const TITLE = "What Are Moonrocks? The Coated, Dusted Nug Everyone Googles";
const CANONICAL = "https://www.kingrockcannabis.com/resources/what-are-moonrocks-weed";
const DESCRIPTION =
  "Moonrocks are one of the most talked-about formats in cannabis slang, and the question \"what are moonrocks\" pulls serious search traffic.";
const PUBLISHED = "2026-12-27";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
    publishedTime: PUBLISHED,
    modifiedTime: PUBLISHED,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": CANONICAL,
    url: CANONICAL,
  },
  url: CANONICAL,
  author: { "@type": "Organization", name: "King Rock" },
  publisher: { "@type": "Organization", name: "King Rock" },
};

export default function WhatAreMoonrocksWeedPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <article className={styles.article}>
        <h1>{TITLE}</h1>
        <p>Last checked: October 25, 2026</p>
        <p>
          They look like something off a space mission: a dense bud, glossy and sticky, rolled in a crust of golden powder. Moonrocks are one of the most talked-about formats in cannabis slang, and the question &quot;<strong>what are moonrocks</strong>&quot; pulls serious search traffic. King Rock, at 1220 King St W by King &amp; Dufferin, breaks it down for adults 19+: what&apos;s in them, how they&apos;re labelled and the myths to drop.
        </p>

        <h2>What are moonrocks, exactly?</h2>
        <p>Three layers, stacked:</p>
        <ol>
          <li><strong>A flower bud</strong> at the core.</li>
          <li><strong>A coating of cannabis concentrate</strong>, often a thick oil or distillate, brushed or dipped on.</li>
          <li><strong>A dusting of kief</strong> rolled over the sticky coating.</li>
        </ol>
        <p>That&apos;s it. A moonrock is flower that&apos;s been coated and dusted. The name is slang, not a legal category.</p>

        <h2>How they&apos;re different from regular flower</h2>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Regular flower</th>
                <th>Moonrock-style</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Surface</td>
                <td>Dry, frosty</td>
                <td>Sticky, crusted</td>
              </tr>
              <tr>
                <td>Ingredients</td>
                <td>Dried cannabis only</td>
                <td>Flower + extract + kief</td>
              </tr>
              <tr>
                <td>Label class</td>
                <td>Dried cannabis</td>
                <td>Cannabis extract (per Health Canada)</td>
              </tr>
              <tr>
                <td>Handling</td>
                <td>Grinds easily</td>
                <td>Gummy; tough to grind</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Once a concentrate or kief is added to flower, it&apos;s no longer plain dried cannabis in the eyes of Canadian labelling rules. Health Canada treats kief itself as a cannabis extract, and products with added extracts follow extract rules.
        </p>

        <h2>What are moonrocks NOT?</h2>
        <ul>
          <li><strong>Not a strain.</strong> Any flower can be the base.</li>
          <li><strong>Not a brand.</strong> The term is used loosely across the industry.</li>
          <li><strong>Not a guarantee of anything.</strong> The only reliable numbers are Total THC and Total CBD on a legal label. Skip any pitch that leans on how a product &quot;hits&quot;.</li>
        </ul>

        <h2>Reading the label on a coated product</h2>
        <p>On a legal package, check:</p>
        <ul>
          <li><strong>Class:</strong> look for extract wording.</li>
          <li><strong>Ingredients:</strong> extracts list them.</li>
          <li><strong>Net weight</strong> and <strong>Total THC / Total CBD.</strong></li>
          <li><strong>Packaging date</strong> and <strong>storage conditions.</strong></li>
        </ul>
        <p>If a &quot;moonrock&quot; is sold with no label at all, that&apos;s a sign it isn&apos;t from the legal supply chain.</p>

        <h2>Storing a sticky product</h2>
        <p>
          Coated buds are messy. Keep them in their sealed container, somewhere cool so the coating doesn&apos;t soften, and well out of reach of kids and pets.
        </p>

        <h2>Why coated flower is an extract on paper</h2>
        <p>
          Health Canada&apos;s 2021 compliance notice spells out the logic. Trichomes separated by sifting, rubbing or beating are cannabis extracts, kief included. Add that kief, or a concentrate, to flower and the finished product is treated as a cannabis extract, not dried cannabis. So a moonrock-style product, by its very construction, sits in the extract class.
        </p>
        <p>
          That&apos;s the paperwork side of the question. It also changes what you&apos;ll see on the label: an ingredient list, extract wording in the class line, and the same health warning box.
        </p>

        <h2>What are moonrocks on a possession count?</h2>
        <p>
          Ontario lets adults 19+ carry up to 30 g of dried cannabis or the equivalent in public. Concentrates count at 0.25 g per 1 g dried. Since coated flower is classed as an extract, the conservative read is to count it at the concentrate rate. Keep it in the original labelled package so the class and weight are clear.
        </p>

        <h2>Moonrocks vs related slang</h2>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Term</th>
                <th>Plain meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Moonrocks</td>
                <td>Flower coated with concentrate and rolled in kief</td>
              </tr>
              <tr>
                <td>Sunrocks</td>
                <td>Variation on the same idea; naming varies</td>
              </tr>
              <tr>
                <td>Infused pre-roll</td>
                <td>Rolled flower with added extract</td>
              </tr>
              <tr>
                <td>Kief</td>
                <td>Loose trichome resin</td>
              </tr>
              <tr>
                <td>Caviar</td>
                <td>Another slang word for coated flower</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Slang shifts by city and by year. The label class line doesn&apos;t.</p>

        <h2>Questions people ask at King &amp; Dufferin</h2>
        <p><strong>Can you grind a moonrock?</strong> Not easily. The sticky coating gums up a grinder. People who handle them usually break them apart by hand.</p>
        <p><strong>Is it a new thing?</strong> The idea of coating flower has been around for years.</p>
        <p><strong>Is there a &quot;best&quot; moonrock?</strong> There isn&apos;t a ranking we&apos;d stand behind. Read the class line, the ingredients and the Total THC and Total CBD values, like you would for any extract.</p>

        <h2>Visitor shortcut</h2>
        <p>
          Short on time in King West? Skip the slang and go straight to the label. Find the class line, the ingredient list and the net weight. If a product is coated or dusted, the class should say extract. That one check answers most moonrock questions faster than any nickname.
        </p>

        <h2>Back to basics</h2>
        <p>
          Moonrocks are a specialty item. If you want the flower side first, the <Link href="/guides">King Rock guides</Link> cover more formats, and the <Link href="/visit">visit page</Link> has trip details. Visit details: <Link href="/weed-dispensary-king-west">King West weed dispensary</Link>.
        </p>
        <p>
          So, what are moonrocks? Flower, coated in concentrate, rolled in kief, and labelled like an extract. King Rock is for adults 19 and over. Staff ask for ID from anyone who looks under 25.
        </p>
      </article>
      <Footer />
    </main>
  );
}
