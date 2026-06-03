import { m as useParams, j as jsxRuntimeExports, i as useSearch, e as useCart, h as ShoppingBag, n as useRouter, r as reactExports, P as PaymentMethod, a as SiInstagram, b as SiFacebook, d as SiWhatsapp, u as ue } from "./index-BGnGmJWy.js";
import { B as Button } from "./button-DUPK51sQ.js";
import { T as Textarea, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./textarea-Dfxczqwu.js";
import { I as Input } from "./input-BGVNCLvg.js";
import { L as Label } from "./label-BuClyLfM.js";
import { S as Separator, C as CircleCheck } from "./separator-nZKXPsOn.js";
import { S as Skeleton } from "./skeleton-DKFWzdg8.js";
import { a as usePlaceOrder } from "./useOrders-DPWYSnRO.js";
import { a as useProduct } from "./useProducts-DwBf6Ahy.js";
import { P as Package } from "./package-BlfB3_4P.js";
import { E as ExternalLink } from "./external-link-Pftx2eNZ.js";
import { M as MessageCircle } from "./message-circle-D_0FQh-L.js";
import "./index-C6LrzdzO.js";
const PAYMENT_NUMBER = "01410096001";
const RING_IMAGES = [
  "/assets/ring-019e598e-c8f7-71e9-9b4e-f7fd65f23684.png",
  "/assets/ring_2-019e598e-c53c-71cc-af72-0f4f474d59a3.png",
  "/assets/ring_3-019e598e-c844-75ed-a739-ce68a86cfba4.png"
];
function formatPrice(price) {
  return `৳${Number(price).toLocaleString()}`;
}
function generateOrderId() {
  const now = /* @__PURE__ */ new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.floor(1e3 + Math.random() * 9e3).toString();
  return `ELR-${date}-${suffix}`;
}
function SingleProductCheckout({ productId }) {
  const search = useSearch({ strict: false });
  const selectedSize = search.size ?? "One Size";
  const quantity = Number(search.quantity ?? 1);
  const imageIndex = Number(search.imageIndex ?? "0");
  const { data: product, isLoading } = useProduct(productId);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(CheckoutSkeleton, {});
  if (!product)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-2xl mx-auto px-4 py-20 text-center",
        "data-ocid": "checkout.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl uppercase", children: "Product not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/products", children: "← Back to Shop" }) })
        ]
      }
    );
  const effectivePrice = product.salePrice ?? product.price;
  const totalPrice = effectivePrice * BigInt(quantity);
  const productImage = product.images && product.images.length > 0 ? product.images[0] : RING_IMAGES[imageIndex] ?? RING_IMAGES[0];
  const items = [{ product, selectedSize, quantity }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckoutForm,
    {
      items,
      totalPrice,
      isCartCheckout: false,
      productImage
    }
  );
}
function CartCheckout() {
  const { items, totalPrice } = useCart();
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-2xl mx-auto px-4 py-20 text-center",
        "data-ocid": "checkout.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 32, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl uppercase mb-4", children: "Your cart is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              className: "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/products", children: "Browse Collection" })
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CheckoutForm, { items, totalPrice, isCartCheckout: true });
}
function CheckoutSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-2xl mx-auto px-4 py-10",
      "data-ocid": "checkout.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 mb-6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
        ] })
      ]
    }
  );
}
function CheckoutForm({
  items,
  totalPrice,
  isCartCheckout,
  productImage
}) {
  var _a, _b, _c, _d;
  const { mutate: placeOrder, isPending } = usePlaceOrder();
  const { clearCart } = useCart();
  const router = useRouter();
  const orderId = reactExports.useMemo(() => generateOrderId(), []);
  const [paymentMethod, setPaymentMethod] = reactExports.useState(
    PaymentMethod.Bkash
  );
  const [form, setForm] = reactExports.useState({
    customerName: "",
    phone: "",
    address: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [confirmOpen, setConfirmOpen] = reactExports.useState(false);
  const validate = () => {
    const newErrors = {};
    if (!form.customerName.trim())
      newErrors.customerName = "Full name is required.";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!/^[0-9+\s-]{6,15}$/.test(form.phone.trim()))
      newErrors.phone = "Enter a valid phone number.";
    if (!form.address.trim())
      newErrors.address = "Delivery address is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const firstItem = items[0];
    placeOrder(
      {
        customerName: form.customerName,
        address: form.address,
        productId: firstItem.product.id,
        productName: isCartCheckout ? `${items.length} items (Cart Order)` : firstItem.product.name,
        price: totalPrice,
        selectedSize: firstItem.selectedSize,
        quantity: BigInt(items.reduce((s, i) => s + i.quantity, 0)),
        paymentMethod
      },
      {
        onSuccess: () => {
          setConfirmOpen(true);
        },
        onError: (err) => ue.error(
          err.message || "Order failed. Please try again."
        )
      }
    );
  };
  const handleConfirmClose = () => {
    setConfirmOpen(false);
    clearCart();
    router.navigate({ to: "/" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "checkout.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground", children: "Checkout" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
            "Complete your order — ",
            items.length,
            " item",
            items.length !== 1 ? "s" : ""
          ] })
        ] }),
        productImage && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-4 mb-6 flex items-center gap-4",
            "data-ocid": "checkout.product-image.card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: productImage,
                  alt: ((_a = items[0]) == null ? void 0 : _a.product.name) ?? "Product",
                  className: "w-full h-full object-cover"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm uppercase tracking-wide text-foreground truncate", children: ((_b = items[0]) == null ? void 0 : _b.product.name) ?? "Product" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                  "Size: ",
                  ((_c = items[0]) == null ? void 0 : _c.selectedSize) ?? "One Size",
                  " · Qty:",
                  " ",
                  ((_d = items[0]) == null ? void 0 : _d.quantity) ?? 1
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-primary mt-1", children: formatPrice(totalPrice) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/30 rounded-xl p-4 mb-6 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold uppercase tracking-widest text-primary mb-0.5", children: "Your Order ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-base text-foreground tracking-wider", children: orderId })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 18, className: "text-primary" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "border-2 border-primary rounded-xl p-5 mb-6",
            "data-ocid": "checkout.payment-instructions.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-primary mb-3", children: "Payment Instructions" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex gap-3 mb-4",
                  "data-ocid": "checkout.payment-method.toggle",
                  children: [PaymentMethod.Bkash, PaymentMethod.Nagad].map((method) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setPaymentMethod(method),
                      "data-ocid": `checkout.payment-${method.toLowerCase()}.toggle`,
                      className: `flex-1 py-2.5 px-4 rounded-lg border-2 text-sm font-bold uppercase tracking-wide transition-all duration-200 ${paymentMethod === method ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/50"}`,
                      children: method
                    },
                    method
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-medium", children: "Send Payment To" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground tracking-wider", children: PAYMENT_NUMBER }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "via",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: paymentMethod })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 bg-destructive/5 border border-destructive/20 rounded-lg px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-destructive", children: "⚠ Only Send Money — No bKash/Nagad verification required" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest", children: "Amount to Send" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: formatPrice(totalPrice) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-4 mb-6",
            "data-ocid": "checkout.summary.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-foreground mb-3", children: "Order Summary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: items.map((item, i) => {
                const effectivePrice = item.product.salePrice ?? item.product.price;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex gap-3 items-center",
                    "data-ocid": `checkout.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-md bg-gradient-to-br from-primary/20 to-muted flex-shrink-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 16, className: "text-primary/40" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-xs uppercase tracking-wide truncate text-foreground", children: item.product.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          "Size: ",
                          item.selectedSize,
                          " · Qty: ",
                          item.quantity
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground flex-shrink-0", children: formatPrice(effectivePrice * BigInt(item.quantity)) })
                    ]
                  },
                  `${item.product.id}-${item.selectedSize}`
                );
              }) }),
              items.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border mt-3 pt-3 flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-base text-foreground", children: formatPrice(totalPrice) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            className: "space-y-5",
            "data-ocid": "checkout.form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "name",
                    className: "text-xs font-bold uppercase tracking-widest",
                    children: "Full Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "name",
                    value: form.customerName,
                    onChange: (e) => setForm((f) => ({ ...f, customerName: e.target.value })),
                    placeholder: "Your full name",
                    className: errors.customerName ? "border-destructive" : "",
                    "data-ocid": "checkout.name.input"
                  }
                ),
                errors.customerName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "checkout.name.field_error",
                    children: errors.customerName
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "phone",
                    className: "text-xs font-bold uppercase tracking-widest",
                    children: "Phone Number"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "phone",
                    type: "tel",
                    value: form.phone,
                    onChange: (e) => setForm((f) => ({ ...f, phone: e.target.value })),
                    placeholder: "e.g. 01712345678",
                    className: errors.phone ? "border-destructive" : "",
                    "data-ocid": "checkout.phone.input"
                  }
                ),
                errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "checkout.phone.field_error",
                    children: errors.phone
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "address",
                    className: "text-xs font-bold uppercase tracking-widest",
                    children: "Delivery Address"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "address",
                    value: form.address,
                    onChange: (e) => setForm((f) => ({ ...f, address: e.target.value })),
                    placeholder: "Full delivery address including district",
                    rows: 3,
                    className: errors.address ? "border-destructive" : "",
                    "data-ocid": "checkout.address.textarea"
                  }
                ),
                errors.address && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "checkout.address.field_error",
                    children: errors.address
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  size: "lg",
                  disabled: isPending,
                  className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide text-sm",
                  "data-ocid": "checkout.submit.submit_button",
                  children: isPending ? "Placing Order..." : "Confirm Order"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: confirmOpen, onOpenChange: setConfirmOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-sm",
            "data-ocid": "checkout.confirmation-modal.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "sr-only", children: "Order Confirmed" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 pt-2 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 36, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl uppercase tracking-tight text-foreground", children: "Order Confirmed!" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                    "Order ID:",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-foreground", children: orderId })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/50 rounded-xl p-4 mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground text-center leading-relaxed", children: "Thanks for buying from us. If you need any help, contact us." }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "http://instagram.com/royault_ig",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 group",
                    "data-ocid": "checkout.confirmation-instagram.link",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiInstagram, { size: 14, className: "text-white" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-foreground", children: "Instagram" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: "@royault_ig" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ExternalLink,
                        {
                          size: 13,
                          className: "text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "http://facebook.com/royaultfb",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 group",
                    "data-ocid": "checkout.confirmation-facebook.link",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiFacebook, { size: 14, className: "text-white" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-foreground", children: "Facebook" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: "facebook.com/royaultfb" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ExternalLink,
                        {
                          size: 13,
                          className: "text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "https://wa.me/8801812188443",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 group",
                    "data-ocid": "checkout.confirmation-whatsapp.link",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 14, className: "text-white" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-foreground", children: "WhatsApp" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "+8801812188443" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        MessageCircle,
                        {
                          size: 13,
                          className: "text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: handleConfirmClose,
                  className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide mt-2",
                  "data-ocid": "checkout.confirmation.close_button",
                  children: "Back to Home"
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
function Checkout() {
  const params = useParams({ strict: false });
  const productId = params.productId;
  if (productId) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SingleProductCheckout, { productId });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CartCheckout, {});
}
export {
  Checkout as default
};
