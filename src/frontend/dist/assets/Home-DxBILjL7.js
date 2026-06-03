import { c as createLucideIcon, j as jsxRuntimeExports, B as Badge, S as ShieldCheck, a as SiInstagram, b as SiFacebook, d as SiWhatsapp, r as reactExports, u as ue } from "./index-BGnGmJWy.js";
import { B as Button } from "./button-DUPK51sQ.js";
import { I as Input } from "./input-BGVNCLvg.js";
import { u as useSubscribeNewsletter } from "./useOrders-DPWYSnRO.js";
import { A as ArrowRight } from "./arrow-right-DnSLKZeZ.js";
import { T as Truck } from "./truck-BXtXOEMe.js";
import { R as RefreshCw } from "./refresh-cw-C-xZM-bW.js";
import { E as ExternalLink } from "./external-link-Pftx2eNZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode);
const vaultTiles = [
  {
    label: "Shirts",
    sub: "Premium streetwear shirts",
    href: "/products?category=Shirts",
    image: "/assets/shirt-019dd8d9-aaa6-745a-9f86-54c6127038f3.webp"
  },
  {
    label: "Oversized T-Shirts",
    sub: "Relaxed-fit statement tees",
    href: "/products?category=OversizedTShirts",
    image: "/assets/over-019dd8d9-a930-7327-af07-96d6fd5dcdb9.webp"
  },
  {
    label: "Pants",
    sub: "Streetwear & formal cuts",
    href: "/products?category=Pants",
    image: "/assets/pants-019dd8d9-a943-77c3-9376-4419c71dadd5.webp"
  }
];
const trustPoints = [
  {
    icon: Truck,
    title: "Swift & Secure Delivery",
    desc: "Arrives in 2–3 Days"
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    desc: "Bkash & Nagad accepted safely"
  },
  {
    icon: RefreshCw,
    title: "Cash on Delivery",
    desc: "Hassle-Free Cash on Delivery Available"
  },
  {
    icon: Headphones,
    title: "Customer Support",
    desc: "We're here whenever you need us"
  }
];
function HeroSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "relative overflow-hidden min-h-[55vh] flex items-end",
      "data-ocid": "home.hero.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
            style: {
              backgroundImage: "url(/assets/generated/hero-midnight-vault.dim_1400x700.jpg)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 pt-20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-5 bg-primary/20 text-primary-foreground border border-primary/40 font-semibold text-[10px] uppercase tracking-[0.2em] px-3 py-1", children: "New Drop Available" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-none text-white max-w-3xl mb-3 uppercase tracking-tight", children: [
            "Elevate Your Style.",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Define Your Night." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs sm:text-sm uppercase tracking-[0.25em] mb-7 max-w-lg", children: "Curated streetwear for the modern night." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                size: "lg",
                className: "bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest transition-smooth px-8",
                "data-ocid": "home.hero.shop-cta.primary_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/products", children: "Shop Now" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                variant: "outline",
                size: "lg",
                className: "border-white/30 text-white bg-transparent hover:bg-white/10 font-semibold uppercase tracking-widest transition-smooth px-8",
                "data-ocid": "home.hero.accessories-cta.secondary_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/products?category=Accessories", children: "Accessories" })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const topCategories = [
  {
    label: "Polo Shirts",
    slug: "polo-shirts",
    href: "/products?category=PoloShirts"
  },
  {
    label: "Striped Shirts",
    slug: "striped-shirts",
    href: "/products?category=StripedShirts"
  },
  {
    label: "Linen Shirts",
    slug: "linen-shirts",
    href: "/products?category=LinenShirts"
  },
  {
    label: "Oversized Shirts",
    slug: "oversized-shirts",
    href: "/products?category=OversizedShirts"
  }
];
function TopCategoriesSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-10 bg-card border-b border-border",
      "data-ocid": "home.top-categories.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end justify-between mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-1", children: "Shop by Style" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-xl sm:text-2xl text-foreground uppercase tracking-tight", children: "Top Categories" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto pb-2 sm:overflow-visible sm:grid sm:grid-cols-4 sm:gap-4 scrollbar-none", children: topCategories.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: cat.href,
            "data-ocid": `home.top-categories.${cat.slug}.link`,
            className: "group flex-shrink-0 w-40 sm:w-auto flex flex-col items-center gap-2.5 p-4 bg-background border border-border rounded-xl hover:border-primary hover:shadow-sm transition-all duration-200 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full aspect-square rounded-lg bg-muted flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-2xl text-muted-foreground/30 uppercase select-none", children: String(i + 1).padStart(2, "0") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-[11px] sm:text-xs uppercase tracking-widest text-foreground group-hover:text-primary transition-colors duration-200 leading-tight", children: cat.label })
            ]
          },
          cat.slug
        )) })
      ] })
    }
  );
}
function VaultSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-background", "data-ocid": "home.vault.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-2", children: "Premium Streetwear Essentials" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-3xl text-foreground uppercase tracking-tight", children: "The Vault" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: "/products?category=Clothes",
          className: "flex items-center gap-1 text-sm font-semibold text-primary hover:underline underline-offset-2",
          "data-ocid": "home.vault.see-all.link",
          children: [
            "Shop All ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5", children: vaultTiles.map((tile) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: tile.href,
        className: "group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-primary hover:shadow-md transition-all duration-300",
        "data-ocid": `home.vault.${tile.label.toLowerCase().replace(/\s+/g, "-")}.link`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: tile.image,
              alt: tile.label,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out",
              loading: "lazy"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base uppercase tracking-widest text-foreground group-hover:text-primary transition-colors duration-200", children: tile.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: tile.sub })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ArrowRight,
              {
                size: 14,
                className: "text-primary opacity-0 group-hover:opacity-100 transition-smooth"
              }
            )
          ] })
        ]
      },
      tile.label
    )) })
  ] }) });
}
function TrustSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      className: "py-14 bg-primary/5 border-y border-primary/10",
      "data-ocid": "home.trust.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-2", children: "Why ROYAULT" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-3xl text-foreground uppercase tracking-tight", children: "Our Promise" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: trustPoints.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center text-center gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-smooth group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 24, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm uppercase tracking-wide text-foreground", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1.5", children: desc })
              ] })
            ]
          },
          title
        )) })
      ] })
    }
  );
}
function NewsletterSection() {
  const [email, setEmail] = reactExports.useState("");
  const { mutate, isPending } = useSubscribeNewsletter();
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      ue.error("Email address cannot be empty.");
      return;
    }
    if (!trimmed.includes("@") || !trimmed.includes(".")) {
      ue.error("Please enter a valid email address.");
      return;
    }
    mutate(trimmed, {
      onSuccess: () => {
        ue.success("You're on the list! Expect exclusive drops soon.");
        setEmail("");
      },
      onError: (err) => ue.error(err.message)
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "py-20 bg-foreground relative overflow-hidden",
      "data-ocid": "home.newsletter.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-xl mx-auto px-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-3", children: "Stay In The Loop" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mb-3", children: "Get Exclusive Offers" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm mb-10 max-w-sm mx-auto", children: "Be first to know about new collections, drops, and exclusive deals." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex gap-2 max-w-sm mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "email",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                placeholder: "your@email.com",
                required: true,
                className: "flex-1 border-white/20 bg-white/10 text-white placeholder:text-white/30 focus-visible:ring-primary focus-visible:border-primary",
                "data-ocid": "home.newsletter.email.input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending,
                className: "bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest transition-smooth px-5",
                "data-ocid": "home.newsletter.submit.submit_button",
                children: isPending ? "..." : "Subscribe"
              }
            )
          ] })
        ] })
      ]
    }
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
      ocid: "home.support.instagram.link"
    },
    {
      href: "http://facebook.com/royaultfb",
      label: "Facebook",
      handle: "facebook.com/royaultfb",
      Icon: SiFacebook,
      iconBg: "bg-blue-600",
      ocid: "home.support.facebook.link"
    },
    {
      href: "https://wa.me/8801812188443",
      label: "WhatsApp",
      handle: "+8801812188443",
      Icon: SiWhatsapp,
      iconBg: "bg-green-500",
      ocid: "home.support.whatsapp.link"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-muted/30", "data-ocid": "home.support.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-black uppercase tracking-[0.25em] text-primary mb-2", children: "Get In Touch" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl sm:text-3xl text-foreground uppercase tracking-tight", children: "Support" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-3 max-w-sm mx-auto", children: "Have a question about your order or want to chat? Reach us on your preferred platform." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto", children: links.map(({ href, label, handle, Icon, iconBg, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href,
        target: "_blank",
        rel: "noopener noreferrer",
        "data-ocid": ocid,
        className: "group flex flex-col items-center gap-3 p-6 bg-card border border-border rounded-2xl hover:border-primary hover:shadow-md transition-all duration-300 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, className: "text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm uppercase tracking-widest text-foreground group-hover:text-primary transition-colors duration-200", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: handle })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ExternalLink,
            {
              size: 13,
              className: "text-muted-foreground/50 group-hover:text-primary transition-colors duration-200"
            }
          )
        ]
      },
      label
    )) })
  ] }) });
}
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopCategoriesSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(VaultSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrustSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SupportSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NewsletterSection, {})
  ] });
}
export {
  Home as default
};
