import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  ExternalLink,
  Headphones,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { useSubscribeNewsletter } from "../hooks/useOrders";
// ─── Data ─────────────────────────────────────────────────────────────────────

const vaultTiles: {
  label: string;
  sub: string;
  href: string;
  image: string;
}[] = [
  {
    label: "Shirts",
    sub: "Premium streetwear shirts",
    href: "/products?category=Shirts",
    image: "/assets/shirt-019dd8d9-aaa6-745a-9f86-54c6127038f3.webp",
  },
  {
    label: "Oversized T-Shirts",
    sub: "Relaxed-fit statement tees",
    href: "/products?category=OversizedTShirts",
    image: "/assets/over-019dd8d9-a930-7327-af07-96d6fd5dcdb9.webp",
  },
  {
    label: "Pants",
    sub: "Streetwear & formal cuts",
    href: "/products?category=Pants",
    image: "/assets/pants-019dd8d9-a943-77c3-9376-4419c71dadd5.webp",
  },
];

const trustPoints = [
  {
    icon: Truck,
    title: "Swift & Secure Delivery",
    desc: "Arrives in 2–3 Days",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    desc: "Bkash & Nagad accepted safely",
  },
  {
    icon: RefreshCw,
    title: "Cash on Delivery",
    desc: "Hassle-Free Cash on Delivery Available",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    desc: "We're here whenever you need us",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

// ─── Sections ─────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden min-h-[55vh] flex items-end"
      data-ocid="home.hero.section"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(/assets/generated/hero-midnight-vault.dim_1400x700.jpg)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 pt-20">
        <Badge className="mb-5 bg-primary/20 text-primary-foreground border border-primary/40 font-semibold text-[10px] uppercase tracking-[0.2em] px-3 py-1">
          New Drop Available
        </Badge>
        <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-none text-white max-w-3xl mb-3 uppercase tracking-tight">
          Elevate Your Style.
          <br />
          <span className="text-primary">Define Your Night.</span>
        </h1>
        <p className="text-white/60 text-xs sm:text-sm uppercase tracking-[0.25em] mb-7 max-w-lg">
          Curated streetwear for the modern night.
        </p>
        <div className="flex gap-3 flex-wrap">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest transition-smooth px-8"
            data-ocid="home.hero.shop-cta.primary_button"
          >
            <a href="/products">Shop Now</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/30 text-white bg-transparent hover:bg-white/10 font-semibold uppercase tracking-widest transition-smooth px-8"
            data-ocid="home.hero.accessories-cta.secondary_button"
          >
            <a href="/products?category=Accessories">Accessories</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

const topCategories = [
  {
    label: "Polo Shirts",
    slug: "polo-shirts",
    href: "/products?category=PoloShirts",
  },
  {
    label: "Striped Shirts",
    slug: "striped-shirts",
    href: "/products?category=StripedShirts",
  },
  {
    label: "Linen Shirts",
    slug: "linen-shirts",
    href: "/products?category=LinenShirts",
  },
  {
    label: "Oversized Shirts",
    slug: "oversized-shirts",
    href: "/products?category=OversizedShirts",
  },
];

function TopCategoriesSection() {
  return (
    <section
      className="py-10 bg-card border-b border-border"
      data-ocid="home.top-categories.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-1">
              Shop by Style
            </p>
            <h2 className="font-display font-black text-xl sm:text-2xl text-foreground uppercase tracking-tight">
              Top Categories
            </h2>
          </div>
        </div>

        {/* Mobile: horizontal scroll — Desktop: 4-column grid */}
        <div className="flex gap-3 overflow-x-auto pb-2 sm:overflow-visible sm:grid sm:grid-cols-4 sm:gap-4 scrollbar-none">
          {topCategories.map((cat, i) => (
            <a
              key={cat.slug}
              href={cat.href}
              data-ocid={`home.top-categories.${cat.slug}.link`}
              className="group flex-shrink-0 w-40 sm:w-auto flex flex-col items-center gap-2.5 p-4 bg-background border border-border rounded-xl hover:border-primary hover:shadow-sm transition-all duration-200 text-center"
            >
              {/* Placeholder tile — image will be added later */}
              <div className="w-full aspect-square rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                <span className="font-display font-black text-2xl text-muted-foreground/30 uppercase select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="font-display font-bold text-[11px] sm:text-xs uppercase tracking-widest text-foreground group-hover:text-primary transition-colors duration-200 leading-tight">
                {cat.label}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function VaultSection() {
  return (
    <section className="py-16 bg-background" data-ocid="home.vault.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-2">
              Premium Streetwear Essentials
            </p>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-foreground uppercase tracking-tight">
              The Vault
            </h2>
          </div>
          <a
            href="/products?category=Clothes"
            className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline underline-offset-2"
            data-ocid="home.vault.see-all.link"
          >
            Shop All <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {vaultTiles.map((tile) => (
            <a
              key={tile.label}
              href={tile.href}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-primary hover:shadow-md transition-all duration-300"
              data-ocid={`home.vault.${tile.label.toLowerCase().replace(/\s+/g, "-")}.link`}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={tile.image}
                  alt={tile.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              </div>
              {/* Info */}
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-base uppercase tracking-widest text-foreground group-hover:text-primary transition-colors duration-200">
                    {tile.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {tile.sub}
                  </p>
                </div>
                <ArrowRight
                  size={14}
                  className="text-primary opacity-0 group-hover:opacity-100 transition-smooth"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section
      className="py-14 bg-primary/5 border-y border-primary/10"
      data-ocid="home.trust.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-2">
            Why ROYAULT
          </p>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-foreground uppercase tracking-tight">
            Our Promise
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPoints.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-smooth group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                <Icon size={24} className="text-primary" />
              </div>
              <div>
                <p className="font-display font-bold text-sm uppercase tracking-wide text-foreground">
                  {title}
                </p>
                <p className="text-xs text-muted-foreground mt-1.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const { mutate, isPending } = useSubscribeNewsletter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error("Email address cannot be empty.");
      return;
    }
    if (!trimmed.includes("@") || !trimmed.includes(".")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    mutate(trimmed, {
      onSuccess: () => {
        toast.success("You're on the list! Expect exclusive drops soon.");
        setEmail("");
      },
      onError: (err) => toast.error(err.message),
    });
  };

  return (
    <section
      className="py-20 bg-foreground relative overflow-hidden"
      data-ocid="home.newsletter.section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-xl mx-auto px-4 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-3">
          Stay In The Loop
        </p>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mb-3">
          Get Exclusive Offers
        </h2>
        <p className="text-white/50 text-sm mb-10 max-w-sm mx-auto">
          Be first to know about new collections, drops, and exclusive deals.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm mx-auto">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="flex-1 border-white/20 bg-white/10 text-white placeholder:text-white/30 focus-visible:ring-primary focus-visible:border-primary"
            data-ocid="home.newsletter.email.input"
          />
          <Button
            type="submit"
            disabled={isPending}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest transition-smooth px-5"
            data-ocid="home.newsletter.submit.submit_button"
          >
            {isPending ? "..." : "Subscribe"}
          </Button>
        </form>
      </div>
    </section>
  );
}

function SupportSection() {
  const links = [
    {
      href: "http://instagram.com/royault_ig",
      label: "Instagram",
      handle: "@royault_ig",
      Icon: SiInstagram,
      iconBg: "bg-gradient-to-br from-purple-500 to-pink-500",
      ocid: "home.support.instagram.link",
    },
    {
      href: "http://facebook.com/royaultfb",
      label: "Facebook",
      handle: "facebook.com/royaultfb",
      Icon: SiFacebook,
      iconBg: "bg-blue-600",
      ocid: "home.support.facebook.link",
    },
    {
      href: "https://wa.me/8801812188443",
      label: "WhatsApp",
      handle: "+8801812188443",
      Icon: SiWhatsapp,
      iconBg: "bg-green-500",
      ocid: "home.support.whatsapp.link",
    },
  ];

  return (
    <section className="py-16 bg-muted/30" data-ocid="home.support.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-2">
            Get In Touch
          </p>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-foreground uppercase tracking-tight">
            Support
          </h2>
          <p className="text-muted-foreground text-sm mt-3 max-w-sm mx-auto">
            Have a question about your order or want to chat? Reach us on your
            preferred platform.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {links.map(({ href, label, handle, Icon, iconBg, ocid }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid={ocid}
              className="group flex flex-col items-center gap-3 p-6 bg-card border border-border rounded-2xl hover:border-primary hover:shadow-md transition-all duration-300 text-center"
            >
              <div
                className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}
              >
                <Icon size={22} className="text-white" />
              </div>
              <div className="min-w-0 w-full">
                <p className="font-display font-bold text-sm uppercase tracking-widest text-foreground group-hover:text-primary transition-colors duration-200">
                  {label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">
                  {handle}
                </p>
              </div>
              <ExternalLink
                size={13}
                className="text-muted-foreground/50 group-hover:text-primary transition-colors duration-200"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div data-ocid="home.page">
      <HeroSection />
      <TopCategoriesSection />
      <VaultSection />
      <TrustSection />
      <SupportSection />
      <NewsletterSection />
    </div>
  );
}
