import { Cookie, CreditCard, Eye, Mail, Shield, UserCheck } from "lucide-react";

type PolicySection = {
  id: string;
  icon: React.ReactNode;
  heading: string;
  body: React.ReactNode;
};

const SECTIONS: PolicySection[] = [
  {
    id: "information-we-collect",
    icon: <Eye className="w-5 h-5" />,
    heading: "Information We Collect",
    body: (
      <>
        <p>
          When you place an order or contact us, ROYAULT may collect the
          following personal information:
        </p>
        <ul>
          <li>
            <strong>Full name</strong> — to address your order and
            communications.
          </li>
          <li>
            <strong>Delivery address</strong> — to ship your items to the
            correct location in Bangladesh.
          </li>
          <li>
            <strong>Phone number</strong> — for order confirmations and delivery
            updates via WhatsApp.
          </li>
          <li>
            <strong>Order details</strong> — items purchased, quantities, sizes,
            and total amount paid.
          </li>
        </ul>
        <p>
          We do <strong>not</strong> collect payment card details. Payments are
          processed externally via Bkash or Nagad using your mobile banking
          credentials on their respective platforms.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-your-information",
    icon: <UserCheck className="w-5 h-5" />,
    heading: "How We Use Your Information",
    body: (
      <>
        <p>Your information is used solely to:</p>
        <ul>
          <li>Process and fulfill your orders accurately.</li>
          <li>Communicate order status and delivery updates.</li>
          <li>Resolve any issues, return, or refund requests.</li>
          <li>Improve our website experience and product offerings.</li>
        </ul>
        <p>
          We will <strong>never</strong> sell, rent, or trade your personal data
          to third parties for marketing or any other purpose.
        </p>
      </>
    ),
  },
  {
    id: "third-party-payments",
    icon: <CreditCard className="w-5 h-5" />,
    heading: "Third-Party Payment Processing",
    body: (
      <>
        <p>
          ROYAULT accepts payments via <strong>Bkash</strong> and{" "}
          <strong>Nagad</strong>. These are independent mobile banking platforms
          governed by their own privacy policies and terms of service.
        </p>
        <p>
          When you complete a payment, you interact directly with Bkash or
          Nagad. ROYAULT only receives a transaction reference number to confirm
          your payment. We do not have access to your banking credentials or
          account information at any point.
        </p>
        <p>
          We encourage you to review the privacy policies of{" "}
          <a
            href="https://www.bkash.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Bkash
          </a>{" "}
          and{" "}
          <a
            href="https://nagad.com.bd"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Nagad
          </a>{" "}
          independently.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    icon: <Shield className="w-5 h-5" />,
    heading: "Data Retention & Security",
    body: (
      <>
        <p>
          Order information is retained for a minimum of 90 days to facilitate
          returns, disputes, and customer support. After that period, data may
          be archived or deleted at our discretion.
        </p>
        <p>
          You may request deletion of your personal data at any time by
          contacting us. We will action your request within 7 business days
          where legally permitted.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    icon: <UserCheck className="w-5 h-5" />,
    heading: "Your Rights",
    body: (
      <>
        <p>As a customer, you have the right to:</p>
        <ul>
          <li>
            <strong>Access</strong> the personal data we hold about you.
          </li>
          <li>
            <strong>Correct</strong> any inaccurate or outdated information.
          </li>
          <li>
            <strong>Request deletion</strong> of your personal data from our
            records.
          </li>
          <li>
            <strong>Withdraw consent</strong> to future communications at any
            time.
          </li>
        </ul>
        <p>
          To exercise any of these rights, contact us via WhatsApp or Instagram
          using the details in the section below.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    icon: <Cookie className="w-5 h-5" />,
    heading: "Cookies & Analytics",
    body: (
      <p>
        Our website may use minimal browser cookies to maintain your cart state
        and improve site performance. We do not use advertising trackers or
        third-party analytics services that share your data externally. You may
        clear cookies at any time via your browser settings.
      </p>
    ),
  },
  {
    id: "contact",
    icon: <Mail className="w-5 h-5" />,
    heading: "Contact Us",
    body: (
      <>
        <p>
          If you have any questions about this Privacy Policy or how your data
          is handled, please reach out to us directly:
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
          <li>
            <strong>Facebook:</strong>{" "}
            <a
              href="http://facebook.com/royaultfb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              facebook.com/royaultfb
            </a>
          </li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <div data-ocid="privacy.page" className="min-h-screen bg-background">
      {/* Hero band */}
      <div className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-5">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            We respect your privacy. This policy explains what data we collect,
            how we use it, and your rights as an ROYAULT customer.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Last updated: April 2026
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="space-y-10">
          {SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              data-ocid={`privacy.${section.id}.section`}
            >
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border">
                <span className="text-primary">{section.icon}</span>
                <h2 className="font-display text-base sm:text-lg font-semibold text-primary tracking-wide uppercase">
                  {section.heading}
                </h2>
              </div>
              <div className="text-foreground/80 leading-relaxed space-y-3 text-sm sm:text-[15px] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-foreground [&_p]:leading-7">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ROYAULT. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
