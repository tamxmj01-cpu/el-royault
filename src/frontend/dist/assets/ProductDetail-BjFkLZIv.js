import { c as createLucideIcon, m as useParams, e as useCart, f as useNavigate, r as reactExports, j as jsxRuntimeExports, h as ShoppingBag, g as StockStatus, B as Badge, S as ShieldCheck, u as ue } from "./index-BGnGmJWy.js";
import { B as Button } from "./button-DUPK51sQ.js";
import { S as Skeleton } from "./skeleton-DKFWzdg8.js";
import { a as useProduct } from "./useProducts-DwBf6Ahy.js";
import { Z as Zap, S as Star } from "./zap-BSKBCaWn.js";
import { T as Truck } from "./truck-BXtXOEMe.js";
import { P as Package } from "./package-BlfB3_4P.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const subcategoryLabels = {
  Rings: "Rings",
  Bracelets: "Bracelets",
  NeckChains: "Neck Chains",
  Glasses: "Glasses",
  Belts: "Belts",
  Shirts: "Shirts",
  OversizedTShirts: "Oversized T-Shirts",
  Pants: "Pants"
};
function formatPrice(price) {
  return `৳${Number(price).toLocaleString()}`;
}
function StarRating({ rating, count }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Star,
      {
        size: 15,
        className: s <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-muted text-muted-foreground"
      },
      s
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: rating.toFixed(1) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
      "(",
      Number(count),
      " reviews)"
    ] })
  ] });
}
const trustBadges = [
  { icon: ShieldCheck, label: "Secure Payment", sublabel: "Bkash & Nagad" },
  { icon: Truck, label: "Fast Delivery", sublabel: "Arrives in 2–3 Days" },
  { icon: Package, label: "Cash on Delivery", sublabel: "Available" }
];
function ProductDetail() {
  const { productId } = useParams({ strict: false });
  const { data: product, isLoading, error } = useProduct(productId);
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = reactExports.useState("");
  const [quantity, setQuantity] = reactExports.useState(1);
  const [imgIndex, setImgIndex] = reactExports.useState(0);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
        "data-ocid": "product-detail.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-28 mb-8 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-3/4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-1/3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
            ] })
          ] })
        ]
      }
    );
  }
  if (error || !product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center",
        "data-ocid": "product-detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 28, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl uppercase tracking-tight mb-2", children: "Product not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "This product may no longer be available." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/products", children: "← Back to Shop" }) })
        ]
      }
    );
  }
  const inStock = product.stockStatus === StockStatus.InStock;
  const effectivePrice = product.salePrice ?? product.price;
  const discountPct = product.salePrice ? Math.round((1 - Number(product.salePrice) / Number(product.price)) * 100) : 0;
  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      ue.error("Please select a size.");
      return;
    }
    addItem(product, selectedSize || "One Size", quantity);
    ue.success(`${product.name} added to cart!`);
  };
  const handleBuyNow = () => {
    if (!selectedSize && product.sizes.length > 0) {
      ue.error("Please select a size.");
      return;
    }
    addItem(product, selectedSize || "One Size", quantity);
    navigate({
      to: "/checkout/$productId",
      params: { productId: product.id },
      search: { size: selectedSize || "One Size", quantity: String(quantity) }
    });
  };
  const subcategoryLabel = subcategoryLabels[product.subcategory] ?? product.subcategory;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "product-detail.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "/products",
              className: "hover:text-foreground transition-colors duration-200 flex items-center gap-1.5",
              "data-ocid": "product-detail.back.link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 13 }),
                " Shop"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `/products?subcategory=${product.subcategory}`,
              className: "hover:text-foreground transition-colors duration-200",
              children: subcategoryLabel
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[200px]", children: product.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square rounded-2xl overflow-hidden border border-border/50 bg-gradient-to-br from-primary/20 via-primary/8 to-muted/60", children: [
              product.images && product.images.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: product.images[imgIndex],
                    alt: product.name,
                    className: "w-full h-full object-cover"
                  }
                ),
                product.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setImgIndex(
                        (imgIndex - 1 + product.images.length) % product.images.length
                      ),
                      "aria-label": "Previous",
                      className: "absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/90 border border-border flex items-center justify-center hover:border-primary transition-all",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 16 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setImgIndex((imgIndex + 1) % product.images.length),
                      "aria-label": "Next",
                      className: "absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/90 border border-border flex items-center justify-center hover:border-primary transition-all",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16 })
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full gap-3 text-primary/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 72, strokeWidth: 1.2 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest", children: subcategoryLabel })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 left-4 flex flex-col gap-2", children: [
                product.isSale && discountPct > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    className: "bg-primary text-primary-foreground font-bold uppercase text-[11px] px-2.5",
                    "data-ocid": "product-detail.sale-badge",
                    children: [
                      "-",
                      discountPct,
                      "%"
                    ]
                  }
                ),
                product.isSale && discountPct === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "bg-primary text-primary-foreground font-bold uppercase text-[11px] px-2.5",
                    "data-ocid": "product-detail.sale-badge",
                    children: "Sale"
                  }
                ),
                product.isLimitedOffer && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "bg-foreground text-background font-bold uppercase text-[11px] px-2.5",
                    "data-ocid": "product-detail.limited-badge",
                    children: "Limited"
                  }
                )
              ] }),
              !inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/70 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold uppercase tracking-widest text-muted-foreground bg-background/90 px-5 py-2.5 rounded-full border border-border", children: "Out of Stock" }) })
            ] }),
            product.images && product.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: product.images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setImgIndex(i),
                "aria-label": `View ${i + 1}`,
                className: `flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all duration-150 ${i === imgIndex ? "border-primary" : "border-border hover:border-primary/60"}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: img,
                    alt: `${product.name} ${i + 1}`,
                    className: "w-full h-full object-cover"
                  }
                )
              },
              img
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `/products?subcategory=${product.subcategory}`,
                  className: "text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors",
                  children: subcategoryLabel
                }
              ),
              product.variant && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: product.variant })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "·" }),
              inStock ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "text-[10px] font-semibold uppercase",
                  "data-ocid": "product-detail.stock-badge",
                  children: "In Stock"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "destructive",
                  className: "text-[10px] font-semibold uppercase",
                  "data-ocid": "product-detail.stock-badge",
                  children: "Out of Stock"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground leading-tight", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating, count: product.reviewCount }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-3xl text-foreground", children: formatPrice(effectivePrice) }),
              product.salePrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg text-muted-foreground line-through", children: formatPrice(product.price) }),
              product.salePrice && discountPct > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-primary", children: [
                "Save ",
                discountPct,
                "%"
              ] })
            ] }),
            product.sizes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product-detail.size-selector", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: [
                  "Size",
                  selectedSize ? `: ${selectedSize}` : ""
                ] }),
                !selectedSize && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-primary font-semibold uppercase tracking-wide", children: "Select a size" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: product.sizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedSize(size),
                  disabled: !inStock,
                  className: `min-w-11 h-10 px-3 text-sm font-semibold rounded-lg border-2 transition-all duration-150 ${selectedSize === size ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-background text-foreground border-border hover:border-primary hover:text-primary"} disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`,
                  "data-ocid": `product-detail.size-${size.toLowerCase()}.button`,
                  children: size
                },
                size
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2.5", children: "Quantity" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-3",
                  "data-ocid": "product-detail.quantity",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setQuantity((q) => Math.max(1, q - 1)),
                        className: "w-9 h-9 rounded-lg border-2 border-border flex items-center justify-center text-base font-bold hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        "data-ocid": "product-detail.quantity-minus.button",
                        "aria-label": "Decrease quantity",
                        children: "−"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 text-center text-base font-bold", children: quantity }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setQuantity((q) => q + 1),
                        className: "w-9 h-9 rounded-lg border-2 border-border flex items-center justify-center text-base font-bold hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        "data-ocid": "product-detail.quantity-plus.button",
                        "aria-label": "Increase quantity",
                        children: "+"
                      }
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 flex-col sm:flex-row", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "lg",
                  onClick: handleAddToCart,
                  disabled: !inStock,
                  className: "flex-1 font-semibold uppercase tracking-wide border-2 hover:border-primary hover:text-primary transition-colors duration-200",
                  "data-ocid": "product-detail.add-to-cart.button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 16, className: "mr-2" }),
                    "Add to Cart"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  onClick: handleBuyNow,
                  disabled: !inStock,
                  className: "flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide transition-colors duration-200",
                  "data-ocid": "product-detail.buy-now.primary_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 16, className: "mr-2" }),
                    "Buy Now"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 pt-2 border-t border-border", children: trustBadges.map(({ icon: Icon, label, sublabel }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center text-center gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: "text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-foreground leading-tight", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground leading-tight", children: sublabel })
                ]
              },
              label
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 pt-8 border-t border-border flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Browse more",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `/products?subcategory=${product.subcategory}`,
                className: "text-primary font-semibold hover:underline underline-offset-2 transition-colors",
                children: subcategoryLabel
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "/products",
              className: "text-sm font-semibold text-foreground hover:text-primary transition-colors underline underline-offset-2",
              "data-ocid": "product-detail.browse-all.link",
              children: "View All Products →"
            }
          )
        ] })
      ]
    }
  );
}
export {
  ProductDetail as default
};
