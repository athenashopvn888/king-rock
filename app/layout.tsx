import RefreshStoreMenu from "./components/RefreshStoreMenu";
import CigaretteStateProvider from "./components/CigaretteStateProvider";
import FleetContentProvider from "./components/FleetContentProvider";
import FullNameNap from "./components/FullNameNap";
import MobileBottomBar from "./components/MobileBottomBar";
import PinnedNavClearance from "./components/PinnedNavClearance";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import JsonLd from "./components/JsonLd";
import { getCigaretteSnapshot, toPublicCigaretteState } from "./lib/cigaretteFeed";
import { getFleetContent } from "./lib/fleetContent";
import { SHOW_CIGARETTES } from "./lib/siteConfig";
import {
  STORE_NAP,
  HOME_DESCRIPTION,
  cannabisStoreJsonLd,
  HOME_DOC_TITLE,
} from "./lib/storeNap";

export const revalidate = 60;

const ROOT_METADATA: Metadata = {
  metadataBase: new URL(STORE_NAP.origin),
  title: {
    default: HOME_DOC_TITLE,
    template: "%s | King Rock",
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "King West dispensary",
    "Liberty Village cannabis",
    "King Rock Cannabis",
    "weed near King and Dufferin",
    "1220b King walk-in",
    "King Street West cannabis",
    "Liberty Village weed store",
    "Exhibition Place dispensary",
    "adults 19+",
  ],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: STORE_NAP.origin,
    siteName: "King Rock",
    title: HOME_DOC_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: "https://www.kingrockcannabis.com/wp-content/uploads/2026/04/46Oi5.jpg",
        width: 1200,
        height: 630,
        alt: "King Rock King West cannabis dispensary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_DOC_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      "https://www.kingrockcannabis.com/wp-content/uploads/2026/04/46Oi5.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: STORE_NAP.origin,
  },
  verification: {
    // google: "your-google-verification-code",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const fleet = await getFleetContent();
  if (!fleet.active) return ROOT_METADATA;
  const description = fleet.pages.Home?.metaDescription || "";
  if (!description || description === ROOT_METADATA.description) return ROOT_METADATA;
  return {
    ...ROOT_METADATA,
    description,
    openGraph: { ...ROOT_METADATA.openGraph, description },
    twitter: { ...ROOT_METADATA.twitter, description },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nap = STORE_NAP;
  const [fleet, cigaretteSnapshot] = await Promise.all([getFleetContent(), getCigaretteSnapshot()]);
  const cigarettes = toPublicCigaretteState(cigaretteSnapshot);
  // Website copy stays on the static switch, then the feed. TV follows the feed flag only.

  return (
    <html lang="en">
      <head>
        <meta name="fleet-content-version" content={fleet.version} />
        <meta name="geo.region" content="CA-ON" />
        <meta name="geo.placename" content="King West, Toronto" />
        <meta name="geo.position" content={`${nap.latitude};${nap.longitude}`} />
        <meta name="ICBM" content={`${nap.latitude}, ${nap.longitude}`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <JsonLd data={cannabisStoreJsonLd()} />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-Z0S71M8ZV8"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
 window.dataLayer = window.dataLayer || [];
 function gtag(){dataLayer.push(arguments);}
 gtag('js', new Date());
 gtag('config', 'G-Z0S71M8ZV8');
 `,
          }}
        />
      </head>
      <body>
        <RefreshStoreMenu />
        <noscript>
          King Rock Cannabis · {nap.addressLine} · {nap.phoneDisplay} ·{" "}
          {nap.hoursLabel} · {nap.ageLine}
        </noscript>
        <Link className="deliveryAnnouncement" href="/delivery">
          NEW DELIVERY MENU IS HERE — CLICK TO EXPLORE
        </Link>
        <FleetContentProvider value={{ active: fleet.active, version: fleet.version, nap: fleet.nap }}>
          <CigaretteStateProvider value={{ ...cigarettes, web: SHOW_CIGARETTES ? cigarettes.web : false }}>
            {children}
            <FullNameNap />
            <PinnedNavClearance />
            <MobileBottomBar />
          </CigaretteStateProvider>
        </FleetContentProvider>
      </body>
    </html>
  );
}
