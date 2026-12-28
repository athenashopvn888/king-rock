"use client";

import { useCigaretteState } from "./CigaretteStateProvider";

import Link from "next/link";
import styles from "./Footer.module.css";
import { STORE_NAP } from "../lib/storeNap";


export default function Footer() {
  const { web: showCigarettes } = useCigaretteState();
  const nap = STORE_NAP;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Column 1 Store Description */}
          <div className={styles.col}>
            <div className={styles.brand}>KING ROCK</div>
            <p className={styles.desc}>
              Walk-in cannabis shop at {nap.addressLine}, on the King West /
              Liberty Village corridor. {nap.ageLine}. {nap.hoursLabel}.
            </p>
            <div className={styles.buttons}>
              <a href={`tel:${nap.phoneIntl}`} className={styles.btnPrimary}>
                Call Now
              </a>
            </div>
          </div>

          {/* Column 2 Contact Info */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contact Info</h3>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Address:</span>
              <span>{nap.streetAddress}</span>
              <span>
                {nap.addressLocality}, {nap.addressRegion} {nap.postalCode}
              </span>
              <span>Canada</span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Phone:</span>
              <span>
                <a href={`tel:${nap.phoneIntl}`} style={{ color: "inherit" }}>
                  {nap.phoneDisplay}
                </a>
              </span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Hours:</span>
              <span className={styles.highlight}>{nap.hoursLabel}</span>
            </div>
          </div>

          {/* Column 3 Quick Links */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <nav className={styles.links}>
              <Link href="/">Home</Link>
              <Link href="/visit">Visit / How to get here</Link>
              <Link href="/hours">Store Hours</Link>
              <Link href="/exotic-weed">Exotic Weed</Link>
              <Link href="/premium-weed">Premium Weed</Link>
              <Link href="/aaa-weed">AAA+ Weed</Link>
              <Link href="/aa-weed">AA Weed</Link>
              <Link href="/budget-weed">Budget Weed</Link>
              <Link href="/items/edibles">Edibles</Link>
              {showCigarettes ? <Link href="/items/cigarettes">Cigarettes</Link> : null}
              <Link href="/items/vapes">Nicotine Vapes</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/delivery">DELIVERY MENU</Link>
              <Link href="/weed-dispensary-king-west">
                Weed Dispensary King West
              </Link>
              <Link href="/info/24-hour-dispensary-king-west">
                24-Hour Dispensary
              </Link>
              <Link href="/info/weed-delivery-king-west">
                Weed Delivery King West
              </Link>
              <Link href="/info/king-west-weed-dispensary">
                King West Dispensary
              </Link>
              <Link href="/info/cheap-weed-king-west">Value Weed King West</Link>
              {showCigarettes ? (
              <Link href="/info/native-cigarettes-king-west">
                Native Cigarettes
              </Link>
              ) : null}
              {showCigarettes ? (
              <Link href="/native-cigarettes-king-west">
                Native Cigarettes King West
              </Link>
              ) : null}
              <Link href="/info/nicotine-vapes-king-west">Nicotine Vapes King West</Link>
              <Link href="/info/weed-store-near-liberty-village">
                Liberty Village Weed Store
              </Link>
              <Link href="/weed-dispensary-toronto/">
                Liberty Village Dispensary Toronto
              </Link>
              <Link href="/contact">Contact Us</Link>
              <Link href="/resources">Resources</Link>
            </nav>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            {new Date().getFullYear()} King Rock Cannabis. Must be 19+ to enter. Please
            review posted store and menu information.
          </p>
        </div>
      </div>
    </footer>
  );
}
