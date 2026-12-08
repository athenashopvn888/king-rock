"use client";

import type { DeliveryProduct } from "../lib/deliveryCatalogParse";
import DeliveryCatalog from "./DeliveryCatalog";
import IdVerificationChat from "./IdVerificationChat";
import "./delivery-experience.css";

export default function DeliveryContent({ initialProducts }: { initialProducts?: DeliveryProduct[] }) {
  return (
    <div className="qlc-delivery-scope">
      <DeliveryCatalog initialProducts={initialProducts} />
      <IdVerificationChat />
    </div>
  );
}
