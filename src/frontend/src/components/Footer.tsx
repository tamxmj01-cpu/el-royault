import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";

const footerLinks = {
  Shop: [
    { label: "New Arrivals", href: "/products?sort=new" },
    { label: "Accessories", href: "/products?category=Accessories" },
    { label: "Clothes", href: "/products?category=Clothes" },
    { label: "Sale", href: "/products?sale=true" },
  ],
  Info: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Returns", href: "/returns" },
    { label: "Shipping Info", href: "/shipping" },
  ],
  Support: [
    { label: "WhatsApp Us", href: "https://wa.me/8801812188443" },
    {
      label: "Instagram DM",
      href: "http://instagram.com/royault_ig",
    },
    { label: "Facebook", href: "http://facebook.com/royaultfb" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              ROYAULT
            </span>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed max-w-xs">
              Elevate Your Style. Define Your Night. Premium streetwear for the
              modern night.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="http://instagram.com/royault_ig"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-primary transition-colors duration-200 p-2 rounded-md hover:bg-muted"
              >
                <SiInstagram size={18} />
              </a>
              <a
                href="http://facebook.com/royaultfb"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-muted-foreground hover:text-primary transition-colors duration-200 p-2 rounded-md hover:bg-muted"
              >
                <SiFacebook size={18} />
              </a>
              <a
                href="https://wa.me/8801812188443"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="text-muted-foreground hover:text-primary transition-colors duration-200 p-2 rounded-md hover:bg-muted"
              >
                <SiWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-display font-semibold text-sm uppercase tracking-widest text-foreground mb-4">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} ROYAULT. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground transition-colors duration-200 underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
