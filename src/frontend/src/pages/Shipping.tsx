import { Clock, MapPin, MessageCircle, Package, Truck } from "lucide-react";

type ShippingSection = {
  id: string;
  icon: React.ReactNode;
  heading: string;
  body: React.ReactNode;
};

const DELIVERY_TABLE = [
  { location: "Dhaka City", time: "1–2 business days", fee: "৳60" },
  { location: "Dhaka Outskirts", time: "2–3 business days", fee: "৳80" },
  { location: "Other Districts", time: "3–7 business days", fee: "৳100–৳130" },
  {
    location: "Remote Areas",
    time: "5–7 business days",
    fee: "Confirmed on order",
  },
];

const SECTIONS: ShippingSection[] = [
  {
    id: "coverage",
    icon: <MapPin className="w-5 h-5" />,
    heading: "Coverage Area",
    body: (
      <>
        <p>
          ROYAULT ships <strong>nationwide across Bangladesh</strong>. We
          deliver to all 64 districts through trusted courier partners including
          Pathao Courier, Steadfast, and RedX.
        </p>
        <p>
          At this time, we do not offer international shipping. All orders must
          have a delivery address within Bangladesh.
        </p>
      </>
    ),
  },
  {
    id: "delivery-timeframes",
    icon: <Clock className="w-5 h-5" />,
    heading: "Delivery Timeframes & Fees",
    body: (
      <>
        <p>
          Estimated delivery times are counted from the day your order is{" "}
          <strong>confirmed and dispatched</strong>, not from the date of order
          placement. Orders are typically dispatched within 24 hours of payment
          confirmation.
        </p>
        <div className="mt-4 rounded-xl overflow-hidden border border-border bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Location
                </th>
                <th className="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Est. Delivery
                </th>
                <th className="text-right px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Shipping Fee
                </th>
              </tr>
            </thead>
            <tbody>
              {DELIVERY_TABLE.map(({ location, time, fee }, i) => (
                <tr
                  key={location}
                  data-ocid={`shipping.delivery_table.item.${i + 1}`}
                  className="border-t border-border"
                >
                  <td className="px-4 py-3 text-foreground font-medium">
                    {location}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{time}</td>
                  <td className="px-4 py-3 text-right font-mono text-foreground">
                    {fee}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          * Fees are approximate and confirmed with your order summary. Remote
          area surcharges may apply at courier discretion.
        </p>
      </>
    ),
  },
  {
    id: "free-shipping",
    icon: <Package className="w-5 h-5" />,
    heading: "Free Shipping Threshold",
    body: (
      <>
        <p>
          Enjoy <strong>free shipping</strong> on all orders over{" "}
          <strong>৳2,000</strong> within Dhaka City. For orders outside Dhaka,
          free shipping applies on orders over <strong>৳2,500</strong>.
        </p>
        <p>
          Free shipping is automatically applied at checkout when your cart
          exceeds the threshold. No promo code needed.
        </p>
      </>
    ),
  },
  {
    id: "order-processing",
    icon: <Truck className="w-5 h-5" />,
    heading: "Order Processing",
    body: (
      <>
        <p>Here's what happens after you place your order:</p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            You submit your order with payment reference (Bkash/Nagad
            transaction ID).
          </li>
          <li>
            Our team verifies your payment — typically within{" "}
            <strong>1–4 hours</strong> during business hours.
          </li>
          <li>
            Once confirmed, your order is packed and handed to the courier.
          </li>
          <li>
            You receive a WhatsApp message with your tracking details and
            estimated delivery date.
          </li>
        </ol>
        <p>
          Orders placed on Fridays or public holidays are processed the next
          business day.
        </p>
      </>
    ),
  },
  {
    id: "tracking",
    icon: <MessageCircle className="w-5 h-5" />,
    heading: "Track Your Order",
    body: (
      <>
        <p>
          Once your order is dispatched, we'll send tracking details via
          WhatsApp so you can monitor your delivery in real time through the
          courier's app or website.
        </p>
        <p>
          For any shipping-related concerns, delayed deliveries, or tracking
          issues, contact us directly:
        </p>
        <ul>
          <li>
            <strong>WhatsApp:</strong>{" "}
            <a
              href="https://wa.me/8801812188443"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              +880 1812-188443
            </a>
          </li>
          <li>
            <strong>Instagram:</strong>{" "}
            <a
              href="http://instagram.com/royault_ig"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              @royault_ig
            </a>
          </li>
        </ul>
        <p>
          Please have your <strong>Order ID</strong> ready when contacting us
          for faster assistance.
        </p>
      </>
    ),
  },
];

export default function ShippingPage() {
  return (
    <div data-ocid="shipping.page" className="min-h-screen bg-background">
      {/* Hero band */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-5">
            <Truck className="w-6 h-6 text-primary" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-3">
            Shipping Info
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            We ship nationwide across Bangladesh. Here's everything you need to
            know about delivery times, fees, and tracking.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Last updated: April 2026
          </p>
        </div>
      </div>

      {/* Quick stats */}
      <div className="bg-muted/30 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Dhaka delivery", value: "1–2 days" },
              { label: "Nationwide", value: "3–7 days" },
              { label: "Free shipping", value: "Over ৳2,000" },
              { label: "Dispatch time", value: "< 24 hrs" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center px-3 py-3 rounded-lg bg-card border border-border"
              >
                <p className="font-display text-lg font-bold text-primary">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="space-y-10">
          {SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              data-ocid={`shipping.${section.id}.section`}
            >
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border">
                <span className="text-primary">{section.icon}</span>
                <h2 className="font-display text-base sm:text-lg font-semibold text-primary tracking-wide uppercase">
                  {section.heading}
                </h2>
              </div>
              <div className="text-foreground/80 leading-relaxed space-y-3 text-sm sm:text-[15px] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ol]:space-y-2 [&_strong]:text-foreground [&_p]:leading-7">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ROYAULT. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
