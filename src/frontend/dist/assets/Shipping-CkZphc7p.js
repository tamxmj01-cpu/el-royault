import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-BGnGmJWy.js";
import { T as Truck } from "./truck-BXtXOEMe.js";
import { P as Package } from "./package-BlfB3_4P.js";
import { M as MessageCircle } from "./message-circle-D_0FQh-L.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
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
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode);
const DELIVERY_TABLE = [
  { location: "Dhaka City", time: "1–2 business days", fee: "৳60" },
  { location: "Dhaka Outskirts", time: "2–3 business days", fee: "৳80" },
  { location: "Other Districts", time: "3–7 business days", fee: "৳100–৳130" },
  {
    location: "Remote Areas",
    time: "5–7 business days",
    fee: "Confirmed on order"
  }
];
const SECTIONS = [
  {
    id: "coverage",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5" }),
    heading: "Coverage Area",
    body: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "ROYAULT ships ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "nationwide across Bangladesh" }),
        ". We deliver to all 64 districts through trusted courier partners including Pathao Courier, Steadfast, and RedX."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "At this time, we do not offer international shipping. All orders must have a delivery address within Bangladesh." })
    ] })
  },
  {
    id: "delivery-timeframes",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5" }),
    heading: "Delivery Timeframes & Fees",
    body: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Estimated delivery times are counted from the day your order is",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "confirmed and dispatched" }),
        ", not from the date of order placement. Orders are typically dispatched within 24 hours of payment confirmation."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 rounded-xl overflow-hidden border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Location" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Est. Delivery" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Shipping Fee" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: DELIVERY_TABLE.map(({ location, time, fee }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `shipping.delivery_table.item.${i + 1}`,
            className: "border-t border-border",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground font-medium", children: location }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: time }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono text-foreground", children: fee })
            ]
          },
          location
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-3", children: "* Fees are approximate and confirmed with your order summary. Remote area surcharges may apply at courier discretion." })
    ] })
  },
  {
    id: "free-shipping",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5" }),
    heading: "Free Shipping Threshold",
    body: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Enjoy ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "free shipping" }),
        " on all orders over",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "৳2,000" }),
        " within Dhaka City. For orders outside Dhaka, free shipping applies on orders over ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "৳2,500" }),
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Free shipping is automatically applied at checkout when your cart exceeds the threshold. No promo code needed." })
    ] })
  },
  {
    id: "order-processing",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-5 h-5" }),
    heading: "Order Processing",
    body: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Here's what happens after you place your order:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "list-decimal pl-5 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "You submit your order with payment reference (Bkash/Nagad transaction ID)." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Our team verifies your payment — typically within",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "1–4 hours" }),
          " during business hours."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Once confirmed, your order is packed and handed to the courier." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "You receive a WhatsApp message with your tracking details and estimated delivery date." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Orders placed on Fridays or public holidays are processed the next business day." })
    ] })
  },
  {
    id: "tracking",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
    heading: "Track Your Order",
    body: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Once your order is dispatched, we'll send tracking details via WhatsApp so you can monitor your delivery in real time through the courier's app or website." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "For any shipping-related concerns, delayed deliveries, or tracking issues, contact us directly:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "WhatsApp:" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://wa.me/8801812188443",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-primary hover:underline",
              children: "+880 1812-188443"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Instagram:" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "http://instagram.com/royault_ig",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-primary hover:underline",
              children: "@royault_ig"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Please have your ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Order ID" }),
        " ready when contacting us for faster assistance."
      ] })
    ] })
  }
];
function ShippingPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "shipping.page", className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-6 h-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-3", children: "Shipping Info" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed", children: "We ship nationwide across Bangladesh. Here's everything you need to know about delivery times, fees, and tracking." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xs text-muted-foreground", children: "Last updated: April 2026" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
      { label: "Dhaka delivery", value: "1–2 days" },
      { label: "Nationwide", value: "3–7 days" },
      { label: "Free shipping", value: "Over ৳2,000" },
      { label: "Dispatch time", value: "< 24 hrs" }
    ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center px-3 py-3 rounded-lg bg-card border border-border",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-bold text-primary", children: stat.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: stat.label })
        ]
      },
      stat.label
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-10", children: SECTIONS.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          id: section.id,
          "data-ocid": `shipping.${section.id}.section`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4 pb-3 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: section.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base sm:text-lg font-semibold text-primary tracking-wide uppercase", children: section.heading })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/80 leading-relaxed space-y-3 text-sm sm:text-[15px] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ol]:space-y-2 [&_strong]:text-foreground [&_p]:leading-7", children: section.body })
          ]
        },
        section.id
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 pt-8 border-t border-border text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " ROYAULT. All rights reserved."
      ] }) })
    ] })
  ] });
}
export {
  ShippingPage as default
};
