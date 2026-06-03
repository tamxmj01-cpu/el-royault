import { c as createLucideIcon, e as useCart, f as useNavigate, j as jsxRuntimeExports, h as ShoppingBag, g as StockStatus } from "./index-BGnGmJWy.js";
import { B as Button } from "./button-DUPK51sQ.js";
import { A as ArrowRight } from "./arrow-right-DnSLKZeZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function formatPrice(price) {
  return `৳${Number(price).toLocaleString()}`;
}
function Cart() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center",
        "data-ocid": "cart.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 32, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl uppercase tracking-tight text-foreground mb-2", children: "Your Cart is Empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "Add some pieces to your collection." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide",
              "data-ocid": "cart.shop.primary_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/products", children: "Browse Collection" })
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "cart.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground mb-8", children: [
          "Your Cart (",
          totalItems,
          " item",
          totalItems !== 1 ? "s" : "",
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4", children: items.map((item, i) => {
            const effectivePrice = item.product.salePrice ?? item.product.price;
            const inStock = item.product.stockStatus === StockStatus.InStock;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card border border-border rounded-lg p-4 flex gap-4 transition-smooth",
                "data-ocid": `cart.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-md bg-gradient-to-br from-primary/20 via-primary/10 to-muted flex-shrink-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 20, className: "text-primary/30" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm uppercase tracking-wide text-foreground truncate", children: item.product.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                          "Size: ",
                          item.selectedSize,
                          !inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-destructive font-medium", children: "Out of Stock" })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => removeItem(item.product.id, item.selectedSize),
                          className: "text-muted-foreground hover:text-destructive transition-colors duration-200 flex-shrink-0 p-1",
                          "aria-label": "Remove item",
                          "data-ocid": `cart.remove.${i + 1}.delete_button`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.quantity - 1
                            ),
                            className: "w-7 h-7 rounded border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-150",
                            "aria-label": "Decrease quantity",
                            "data-ocid": `cart.quantity-minus.${i + 1}.button`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 12 })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center text-sm font-semibold", children: item.quantity }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.quantity + 1
                            ),
                            className: "w-7 h-7 rounded border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-150",
                            "aria-label": "Increase quantity",
                            "data-ocid": `cart.quantity-plus.${i + 1}.button`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 })
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground", children: formatPrice(effectivePrice * BigInt(item.quantity)) }),
                        item.quantity > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          formatPrice(effectivePrice),
                          " each"
                        ] })
                      ] })
                    ] })
                  ] })
                ]
              },
              `${item.product.id}-${item.selectedSize}`
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-lg p-5 sticky top-24",
              "data-ocid": "cart.summary.panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-sm uppercase tracking-widest text-foreground mb-4", children: "Order Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 text-sm mb-4", children: items.map((item) => {
                  const effectivePrice = item.product.salePrice ?? item.product.price;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex justify-between gap-2",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground truncate flex-1 min-w-0", children: [
                          item.product.name,
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs", children: [
                            "×",
                            item.quantity
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium flex-shrink-0", children: formatPrice(effectivePrice * BigInt(item.quantity)) })
                      ]
                    },
                    `${item.product.id}-${item.selectedSize}`
                  );
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 mb-2 space-y-1.5 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      "Subtotal (",
                      totalItems,
                      " items)"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: formatPrice(totalPrice) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Calculated at checkout" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 mb-5 flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm uppercase tracking-wide", children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg text-foreground", children: formatPrice(totalPrice) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: () => navigate({ to: "/checkout/cart" }),
                    className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide",
                    "data-ocid": "cart.checkout.primary_button",
                    children: [
                      "Proceed to Order ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14, className: "ml-1" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    variant: "ghost",
                    size: "sm",
                    className: "w-full mt-2 text-muted-foreground hover:text-foreground",
                    "data-ocid": "cart.continue-shopping.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/products", children: "← Continue Shopping" })
                  }
                )
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
export {
  Cart as default
};
