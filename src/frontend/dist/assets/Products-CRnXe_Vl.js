import { c as createLucideIcon, e as useCart, f as useNavigate, r as reactExports, g as StockStatus, j as jsxRuntimeExports, h as ShoppingBag, B as Badge, u as ue, i as useSearch, C as Category, k as Search, X, l as Subcategory } from "./index-BGnGmJWy.js";
import { B as Button } from "./button-DUPK51sQ.js";
import { I as Input } from "./input-BGVNCLvg.js";
import { S as Skeleton } from "./skeleton-DKFWzdg8.js";
import { Z as Zap, S as Star } from "./zap-BSKBCaWn.js";
import { u as useProducts } from "./useProducts-DwBf6Ahy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function formatPrice(price) {
  return `৳${Number(price).toLocaleString()}`;
}
function StarRating({ rating }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
    [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Star,
      {
        size: 11,
        className: s <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-muted text-muted-foreground"
      },
      s
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: rating.toFixed(1) })
  ] });
}
function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = reactExports.useState(product.sizes[0] ?? "");
  const effectivePrice = product.salePrice ?? product.price;
  const inStock = product.stockStatus === StockStatus.InStock;
  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      ue.error("Please select a size first.");
      return;
    }
    addItem(product, selectedSize || "One Size");
    ue.success(`${product.name} added to cart!`);
  };
  const handlePurchaseNow = () => {
    if (!selectedSize && product.sizes.length > 0) {
      ue.error("Please select a size first.");
      return;
    }
    addItem(product, selectedSize || "One Size");
    navigate({
      to: "/checkout/$productId",
      params: { productId: product.id },
      search: { size: selectedSize || "One Size", quantity: "1" }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: "group bg-card border border-border rounded-lg overflow-hidden flex flex-col shadow-card hover:shadow-md transition-shadow duration-300",
      "data-ocid": `product.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: `/products/${product.id}`,
            className: "relative block aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 via-primary/10 to-muted",
            children: [
              product.images && product.images.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.images[0],
                  alt: product.name,
                  className: "absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out",
                  loading: "lazy"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 28, className: "text-primary/40" }) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 group-hover:scale-105 transition-transform duration-500 ease-out" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 left-2 flex flex-col gap-1", children: [
                product.isSale && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wide px-2 py-0.5",
                    "data-ocid": `product.sale-badge.${index}`,
                    children: "Sale"
                  }
                ),
                product.isLimitedOffer && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "bg-foreground text-background text-[10px] font-bold uppercase tracking-wide px-2 py-0.5",
                    "data-ocid": `product.limited-badge.${index}`,
                    children: "Limited"
                  }
                )
              ] }),
              !inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground bg-background/80 px-3 py-1 rounded-full border border-border", children: "Out of Stock" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-4 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-primary", children: product.subcategory }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `/products/${product.id}`,
              className: "hover:text-primary transition-colors duration-200",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm leading-snug line-clamp-2 text-foreground", children: product.name })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-base text-foreground", children: formatPrice(effectivePrice) }),
            product.salePrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground line-through", children: formatPrice(product.price) })
          ] }),
          product.sizes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-1.5", children: "Size" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex flex-wrap gap-1",
                "data-ocid": `product.size-selector.${index}`,
                children: product.sizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedSize(size),
                    disabled: !inStock,
                    className: `min-w-8 h-7 px-2 text-xs font-medium rounded border transition-all duration-150 ${selectedSize === size ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:border-primary hover:text-primary"} disabled:opacity-40 disabled:cursor-not-allowed`,
                    "data-ocid": `product.size-${size.toLowerCase()}.${index}`,
                    children: size
                  },
                  size
                ))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-auto pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: handleAddToCart,
                disabled: !inStock,
                className: "flex-1 text-xs font-semibold border-border hover:border-primary hover:text-primary transition-colors duration-200",
                "data-ocid": `product.add-to-cart.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 13, className: "mr-1" }),
                  "Add to Cart"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                onClick: handlePurchaseNow,
                disabled: !inStock,
                className: "flex-1 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200",
                "data-ocid": `product.buy-now.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 13, className: "mr-1" }),
                  "Buy Now"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const subcategoryLabels = {
  Rings: "Rings",
  Bracelets: "Bracelets",
  Chains: "Chains",
  Glasses: "Glasses",
  Watches: "Watches",
  Shirts: "Shirts",
  OversizedTShirts: "Oversized T-Shirts",
  Pants: "Pants"
};
const subcategoryToCategory = {
  Rings: Category.Accessories,
  Bracelets: Category.Accessories,
  Chains: Category.Accessories,
  Glasses: Category.Accessories,
  Watches: Category.Accessories,
  Shirts: Category.Clothes,
  OversizedTShirts: Category.Clothes,
  Pants: Category.Clothes
};
function setParam(key, value) {
  const params = new URLSearchParams(window.location.search);
  if (value) params.set(key, value);
  else params.delete(key);
  window.location.search = params.toString();
}
function clearAllFilters() {
  window.location.href = "/products";
}
function Products() {
  const search = useSearch({ strict: false });
  const [showFilters, setShowFilters] = reactExports.useState(false);
  const [localSearch, setLocalSearch] = reactExports.useState(search.search ?? "");
  const [localMin, setLocalMin] = reactExports.useState(search.minPrice ?? "");
  const [localMax, setLocalMax] = reactExports.useState(search.maxPrice ?? "");
  const categoryParam = search.category;
  const subcategoryParam = search.subcategory;
  const saleParam = search.sale === "true";
  const sortParam = search.sort;
  const searchQuery = (search.search ?? "").toLowerCase();
  const minPrice = search.minPrice ? Number(search.minPrice) : void 0;
  const maxPrice = search.maxPrice ? Number(search.maxPrice) : void 0;
  const { data: products, isLoading } = useProducts();
  const filtered = reactExports.useMemo(() => {
    if (!products) return [];
    let result = [...products];
    if (categoryParam)
      result = result.filter((p) => p.category === categoryParam);
    if (subcategoryParam)
      result = result.filter((p) => p.subcategory === subcategoryParam);
    if (saleParam) result = result.filter((p) => p.isSale);
    if (searchQuery)
      result = result.filter(
        (p) => {
          var _a;
          return p.name.toLowerCase().includes(searchQuery) || ((_a = subcategoryLabels[p.subcategory]) == null ? void 0 : _a.toLowerCase().includes(searchQuery)) || p.subcategory.toLowerCase().includes(searchQuery);
        }
      );
    if (minPrice !== void 0)
      result = result.filter((p) => Number(p.salePrice ?? p.price) >= minPrice);
    if (maxPrice !== void 0)
      result = result.filter((p) => Number(p.salePrice ?? p.price) <= maxPrice);
    if (sortParam === "new") result = [...result].reverse();
    if (sortParam === "price-asc")
      result = [...result].sort(
        (a, b) => Number((a.salePrice ?? a.price) - (b.salePrice ?? b.price))
      );
    if (sortParam === "price-desc")
      result = [...result].sort(
        (a, b) => Number((b.salePrice ?? b.price) - (a.salePrice ?? a.price))
      );
    return result;
  }, [
    products,
    categoryParam,
    subcategoryParam,
    saleParam,
    sortParam,
    searchQuery,
    minPrice,
    maxPrice
  ]);
  const pageTitle = subcategoryParam ? subcategoryLabels[subcategoryParam] ?? subcategoryParam : categoryParam === Category.Accessories ? "Accessories" : categoryParam === Category.Clothes ? "Clothes" : saleParam ? "On Sale" : sortParam === "new" ? "New Arrivals" : searchQuery ? `Search: "${search.search}"` : "All Products";
  const activeFilters = [
    categoryParam ? { label: categoryParam, key: "category" } : null,
    subcategoryParam ? {
      label: subcategoryLabels[subcategoryParam] ?? subcategoryParam,
      key: "subcategory"
    } : null,
    saleParam ? { label: "On Sale", key: "sale" } : null,
    minPrice !== void 0 ? { label: `Min ৳${minPrice}`, key: "minPrice" } : null,
    maxPrice !== void 0 ? { label: `Max ৳${maxPrice}`, key: "maxPrice" } : null
  ].filter(Boolean);
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setParam("search", localSearch || null);
  };
  const handlePriceApply = () => {
    const params = new URLSearchParams(window.location.search);
    if (localMin) params.set("minPrice", localMin);
    else params.delete("minPrice");
    if (localMax) params.set("maxPrice", localMax);
    else params.delete("maxPrice");
    window.location.search = params.toString();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10",
      "data-ocid": "products.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "form",
          {
            onSubmit: handleSearchSubmit,
            className: "mb-8",
            "data-ocid": "products.search-form",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Search,
                {
                  size: 16,
                  className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: localSearch,
                  onChange: (e) => setLocalSearch(e.target.value),
                  placeholder: "Search products…",
                  className: "pl-10 pr-4 h-11 text-sm bg-background border-input focus-visible:ring-ring",
                  "data-ocid": "products.search_input"
                }
              ),
              localSearch && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setLocalSearch("");
                    setParam("search", null);
                  },
                  className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                  "aria-label": "Clear search",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground", children: pageTitle }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: isLoading ? "Loading..." : `${filtered.length} product${filtered.length !== 1 ? "s" : ""}` })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: sortParam ?? "",
                onChange: (e) => setParam("sort", e.target.value || null),
                className: "border border-input rounded-md px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                "data-ocid": "products.sort.select",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Sort: Default" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "new", children: "Newest First" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-asc", children: "Price: Low to High" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-desc", children: "Price: High to Low" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => setShowFilters((o) => !o),
                className: "flex items-center gap-1.5",
                "data-ocid": "products.filter.toggle",
                "aria-expanded": showFilters,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { size: 14 }),
                  "Filters",
                  activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 bg-primary text-primary-foreground rounded-full text-[10px] w-4 h-4 flex items-center justify-center font-bold", children: activeFilters.length })
                ]
              }
            )
          ] })
        ] }),
        showFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-5 mb-6 space-y-5",
            "data-ocid": "products.filter.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5", children: "Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "/products",
                      className: `px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-150 ${!categoryParam && !subcategoryParam ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"}`,
                      "data-ocid": "products.category-all.tab",
                      children: "All"
                    }
                  ),
                  Object.values(Category).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: `/products?category=${cat}`,
                      className: `px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-150 ${categoryParam === cat ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"}`,
                      "data-ocid": `products.category-${cat.toLowerCase()}.tab`,
                      children: cat
                    },
                    cat
                  ))
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5", children: "Subcategory" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: Object.values(Subcategory).map((sub) => {
                  const isActive = subcategoryParam === sub;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: `/products?category=${subcategoryToCategory[sub]}&subcategory=${sub}`,
                      className: `px-2.5 py-1 rounded-full text-xs font-medium transition-colors duration-150 border ${isActive ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:border-primary hover:text-primary"}`,
                      "data-ocid": `products.subcategory-${sub.toLowerCase()}.tab`,
                      children: subcategoryLabels[sub] ?? sub
                    },
                    sub
                  );
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5", children: "Price Range (৳)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: 0,
                      placeholder: "Min",
                      value: localMin,
                      onChange: (e) => setLocalMin(e.target.value),
                      className: "w-24 h-8 text-sm",
                      "data-ocid": "products.price-min.input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "–" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: 0,
                      placeholder: "Max",
                      value: localMax,
                      onChange: (e) => setLocalMax(e.target.value),
                      className: "w-24 h-8 text-sm",
                      "data-ocid": "products.price-max.input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      variant: "outline",
                      onClick: handlePriceApply,
                      className: "h-8 text-xs font-semibold uppercase tracking-wide",
                      "data-ocid": "products.price-apply.button",
                      children: "Apply"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5", children: "Special" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "/products?sale=true",
                    className: `inline-block px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-150 ${saleParam ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"}`,
                    "data-ocid": "products.sale.tab",
                    children: "On Sale"
                  }
                )
              ] })
            ]
          }
        ),
        activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-wrap gap-2 mb-5",
            "data-ocid": "products.active-filters",
            children: [
              activeFilters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "secondary",
                  className: "flex items-center gap-1 cursor-pointer hover:bg-muted/80 select-none",
                  onClick: () => setParam(f.key, null),
                  children: [
                    f.label,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 11 })
                  ]
                },
                f.key
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: clearAllFilters,
                  className: "text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors duration-150",
                  "data-ocid": "products.clear-filters.button",
                  children: "Clear all"
                }
              )
            ]
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4",
            "data-ocid": "products.loading_state",
            children: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[4/3] rounded-lg" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" })
            ] }, k))
          }
        ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-24", "data-ocid": "products.empty_state", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 28, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl uppercase tracking-tight text-foreground mb-2", children: "No products found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8 max-w-xs mx-auto", children: searchQuery ? `No results for "${search.search}". Try a different search.` : "No products match your current filters." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: clearAllFilters,
              "data-ocid": "products.browse-all.button",
              children: "Browse All Products"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4",
            "data-ocid": "products.list",
            children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 }, product.id))
          }
        )
      ]
    }
  );
}
export {
  Products as default
};
