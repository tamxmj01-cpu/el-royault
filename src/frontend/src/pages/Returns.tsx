import {
  Banknote,
  CheckCircle,
  MessageCircle,
  RefreshCw,
  XCircle,
} from "lucide-react";

type ReturnSection = {
  id: string;
  icon: React.ReactNode;
  heading: string;
  body: React.ReactNode;
};

const SECTIONS: ReturnSection[] = [
  {
    id: "return-window",
    icon: <RefreshCw className="w-5 h-5" />,
    heading: "Return Window",
    body: (
      <>
        <p>
          We accept returns within <strong>7 calendar days</strong> of your
          confirmed delivery date. To be eligible for a return, items must meet
          all conditions listed below.
        </p>
        <p>
          Returns requested after 7 days will not be accepted under any
          circumstances. Please inspect your order promptly upon arrival.
        </p>
      </>
    ),
  },
  {
    id: "return-conditions",
    icon: <CheckCircle className="w-5 h-5" />,
    heading: "Eligibility Conditions",
    body: (
      <>
        <p>To qualify for a return, the item must be:</p>
        <ul>
          <li>
            <strong>Unworn and unused</strong> — never worn, tried on outside of
            fitting, or used in any way.
          </li>
          <li>
            <strong>Unwashed</strong> — original condition, no laundering or
            dry-cleaning.
          </li>
          <li>
            <strong>Tags intact</strong> — all original brand/product tags must
            still be attached.
          </li>
          <li>
            <strong>Original packaging</strong> — returned in the packaging it
            was received in wherever possible.
          </li>
          <li>
            <strong>No damage</strong> — free from stains, tears, odors, or any
            signs of damage caused by the customer.
          </li>
        </ul>
        <p>
          We reserve the right to reject returns that do not meet these
          conditions upon inspection.
        </p>
      </>
    ),
  },
  {
    id: "non-returnable",
    icon: <XCircle className="w-5 h-5" />,
    heading: "Non-Returnable Items",
    body: (
      <>
        <p>The following items are final sale and cannot be returned:</p>
        <ul>
          <li>
            Items marked as <strong>Sale</strong> or purchased at a discounted
            price.
          </li>
          <li>
            <strong>Limited edition</strong> or exclusive drops.
          </li>
          <li>
            Items that show signs of wear, wash, or customer-caused damage.
          </li>
          <li>Items returned without original tags or packaging.</li>
          <li>Accessories (rings, chains, bracelets) for hygiene reasons.</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-to-return",
    icon: <MessageCircle className="w-5 h-5" />,
    heading: "How to Initiate a Return",
    body: (
      <>
        <p>
          To start a return, contact us within the 7-day window via WhatsApp:
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            Message us on{" "}
            <a
              href="https://wa.me/8801812188443"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              WhatsApp: +880 1812-188443
            </a>
          </li>
          <li>
            Include your <strong>Order ID</strong>, the item(s) you wish to
            return, and your reason for the return.
          </li>
          <li>
            Attach clear photos of the item showing its current condition.
          </li>
          <li>
            Our team will review your request within{" "}
            <strong>24–48 hours</strong> and provide drop-off or pickup
            instructions.
          </li>
        </ol>
        <p>
          Do not ship any items back without first receiving written
          confirmation from our team. Unauthorized returns will not be
          processed.
        </p>
      </>
    ),
  },
  {
    id: "refund-process",
    icon: <Banknote className="w-5 h-5" />,
    heading: "Refund Process & Timeline",
    body: (
      <>
        <p>
          Once we receive and inspect your returned item, we will notify you of
          the approval or rejection of your refund.
        </p>
        <ul>
          <li>
            <strong>Approved refunds</strong> are processed within{" "}
            <strong>3–5 business days</strong> via the original payment method
            (Bkash or Nagad).
          </li>
          <li>
            <strong>Exchange requests</strong> (different size or color) are
            subject to stock availability and will be confirmed before
            processing.
          </li>
          <li>
            <strong>Rejected returns</strong> will be shipped back to the
            customer at their expense.
          </li>
        </ul>
        <p>
          If you have not received your refund after 5 business days, please
          contact us on WhatsApp with your order ID and transaction details.
        </p>
      </>
    ),
  },
];

export default function ReturnsPage() {
  return (
    <div data-ocid="returns.page" className="min-h-screen bg-background">
      {/* Hero band */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-5">
            <RefreshCw className="w-6 h-6 text-primary" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-3">
            Return Policy
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            We want you to love what you ordered. If something isn't right,
            here's how our 7-day return process works.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Last updated: April 2026
          </p>
        </div>
      </div>

      {/* Quick summary chips */}
      <div className="bg-muted/30 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            {[
              "7-day return window",
              "Items must be unworn & unused",
              "WhatsApp to initiate",
              "Refund in 3–5 business days",
            ].map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                {chip}
              </span>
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
              data-ocid={`returns.${section.id}.section`}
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

        {/* CTA */}
        <div className="mt-12 p-6 rounded-xl bg-primary/5 border border-primary/15 text-center">
          <p className="text-sm text-foreground font-medium mb-2">
            Need to start a return?
          </p>
          <p className="text-xs text-muted-foreground mb-4">
            Reach out within 7 days of delivery on WhatsApp and we'll take care
            of you.
          </p>
          <a
            href="https://wa.me/8801812188443"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="returns.whatsapp_button"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-smooth"
          >
            <MessageCircle className="w-4 h-4" />
            Contact on WhatsApp
          </a>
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
