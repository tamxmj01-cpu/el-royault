import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearch } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Category, Subcategory } from "../backend";
import { ProductCard } from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

const subcategoryLabels: Record<string, string> = {
  Rings: "Rings",
  Bracelets: "Bracelets",
  Chains: "Chains",
  Glasses: "Glasses",
  Watches: "Watches",
  Shirts: "Shirts",
  OversizedTShirts: "Oversized T-Shirts",
  Pants: "Pants",
};

const subcategoryToCategory: Record<string, Category> = {
  Rings: Category.Accessories,
  Bracelets: Category.Accessories,
  Chains: Category.Accessories,
  Glasses: Category.Accessories,
  Watches: Category.Accessories,
  Shirts: Category.Clothes,
  OversizedTShirts: Category.Clothes,
  Pants: Category.Clothes,
};

function setParam(key: string, value: string | null) {
  const params = new URLSearchParams(window.location.search);
  if (value) params.set(key, value);
  else params.delete(key);
  window.location.search = params.toString();
}

function clearAllFilters() {
  window.location.href = "/products";
}

export default function Products() {
  const search = useSearch({ strict: false }) as Record<string, string>;
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState(search.search ?? "");
  const [localMin, setLocalMin] = useState(search.minPrice ?? "");
  const [localMax, setLocalMax] = useState(search.maxPrice ?? "");

  const categoryParam = search.category as Category | undefined;
  const subcategoryParam = search.subcategory as Subcategory | undefined;
  const saleParam = search.sale === "true";
  const sortParam = search.sort;
  const searchQuery = (search.search ?? "").toLowerCase();
  const minPrice = search.minPrice ? Number(search.minPrice) : undefined;
  const maxPrice = search.maxPrice ? Number(search.maxPrice) : undefined;

  const { data: products, isLoading } = useProducts();

  const filtered = useMemo(() => {
    if (!products) return [];
    let result = [...products];
    if (categoryParam)
      result = result.filter((p) => p.category === categoryParam);
    if (subcategoryParam)
      result = result.filter((p) => p.subcategory === subcategoryParam);
    if (saleParam) result = result.filter((p) => p.isSale);
    if (searchQuery)
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery) ||
          subcategoryLabels[p.subcategory]
            ?.toLowerCase()
            .includes(searchQuery) ||
          p.subcategory.toLowerCase().includes(searchQuery),
      );
    if (minPrice !== undefined)
      result = result.filter((p) => Number(p.salePrice ?? p.price) >= minPrice);
    if (maxPrice !== undefined)
      result = result.filter((p) => Number(p.salePrice ?? p.price) <= maxPrice);
    if (sortParam === "new") result = [...result].reverse();
    if (sortParam === "price-asc")
      result = [...result].sort((a, b) =>
        Number((a.salePrice ?? a.price) - (b.salePrice ?? b.price)),
      );
    if (sortParam === "price-desc")
      result = [...result].sort((a, b) =>
        Number((b.salePrice ?? b.price) - (a.salePrice ?? a.price)),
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
    maxPrice,
  ]);

  const pageTitle = subcategoryParam
    ? (subcategoryLabels[subcategoryParam] ?? subcategoryParam)
    : categoryParam === Category.Accessories
      ? "Accessories"
      : categoryParam === Category.Clothes
        ? "Clothes"
        : saleParam
          ? "On Sale"
          : sortParam === "new"
            ? "New Arrivals"
            : searchQuery
              ? `Search: "${search.search}"`
              : "All Products";

  const activeFilters: { label: string; key: string }[] = [
    categoryParam ? { label: categoryParam, key: "category" } : null,
    subcategoryParam
      ? {
          label: subcategoryLabels[subcategoryParam] ?? subcategoryParam,
          key: "subcategory",
        }
      : null,
    saleParam ? { label: "On Sale", key: "sale" } : null,
    minPrice !== undefined
      ? { label: `Min ৳${minPrice}`, key: "minPrice" }
      : null,
    maxPrice !== undefined
      ? { label: `Max ৳${maxPrice}`, key: "maxPrice" }
      : null,
  ].filter(Boolean) as { label: string; key: string }[];

  const handleSearchSubmit = (e: React.FormEvent) => {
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

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      data-ocid="products.page"
    >
      {/* Search bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="mb-8"
        data-ocid="products.search-form"
      >
        <div className="relative max-w-xl">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <Input
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search products…"
            className="pl-10 pr-4 h-11 text-sm bg-background border-input focus-visible:ring-ring"
            data-ocid="products.search_input"
          />
          {localSearch && (
            <button
              type="button"
              onClick={() => {
                setLocalSearch("");
                setParam("search", null);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </form>

      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground">
            {pageTitle}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isLoading
              ? "Loading..."
              : `${filtered.length} product${filtered.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={sortParam ?? ""}
            onChange={(e) => setParam("sort", e.target.value || null)}
            className="border border-input rounded-md px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="products.sort.select"
          >
            <option value="">Sort: Default</option>
            <option value="new">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowFilters((o) => !o)}
            className="flex items-center gap-1.5"
            data-ocid="products.filter.toggle"
            aria-expanded={showFilters}
          >
            <SlidersHorizontal size={14} />
            Filters
            {activeFilters.length > 0 && (
              <span className="ml-1 bg-primary text-primary-foreground rounded-full text-[10px] w-4 h-4 flex items-center justify-center font-bold">
                {activeFilters.length}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div
          className="bg-card border border-border rounded-xl p-5 mb-6 space-y-5"
          data-ocid="products.filter.panel"
        >
          {/* Category */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="/products"
                className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-150 ${
                  !categoryParam && !subcategoryParam
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"
                }`}
                data-ocid="products.category-all.tab"
              >
                All
              </a>
              {Object.values(Category).map((cat) => (
                <a
                  key={cat}
                  href={`/products?category=${cat}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-150 ${
                    categoryParam === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"
                  }`}
                  data-ocid={`products.category-${cat.toLowerCase()}.tab`}
                >
                  {cat}
                </a>
              ))}
            </div>
          </div>

          {/* Subcategory */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5">
              Subcategory
            </p>
            <div className="flex flex-wrap gap-2">
              {Object.values(Subcategory).map((sub) => {
                const isActive = subcategoryParam === sub;
                return (
                  <a
                    key={sub}
                    href={`/products?category=${subcategoryToCategory[sub]}&subcategory=${sub}`}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors duration-150 border ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-border hover:border-primary hover:text-primary"
                    }`}
                    data-ocid={`products.subcategory-${sub.toLowerCase()}.tab`}
                  >
                    {subcategoryLabels[sub] ?? sub}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Price range */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5">
              Price Range (৳)
            </p>
            <div className="flex items-center gap-3">
              <Input
                type="number"
                min={0}
                placeholder="Min"
                value={localMin}
                onChange={(e) => setLocalMin(e.target.value)}
                className="w-24 h-8 text-sm"
                data-ocid="products.price-min.input"
              />
              <span className="text-muted-foreground text-sm">–</span>
              <Input
                type="number"
                min={0}
                placeholder="Max"
                value={localMax}
                onChange={(e) => setLocalMax(e.target.value)}
                className="w-24 h-8 text-sm"
                data-ocid="products.price-max.input"
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handlePriceApply}
                className="h-8 text-xs font-semibold uppercase tracking-wide"
                data-ocid="products.price-apply.button"
              >
                Apply
              </Button>
            </div>
          </div>

          {/* Special */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2.5">
              Special
            </p>
            <a
              href="/products?sale=true"
              className={`inline-block px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide transition-colors duration-150 ${
                saleParam
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"
              }`}
              data-ocid="products.sale.tab"
            >
              On Sale
            </a>
          </div>
        </div>
      )}

      {/* Active filter badges */}
      {activeFilters.length > 0 && (
        <div
          className="flex flex-wrap gap-2 mb-5"
          data-ocid="products.active-filters"
        >
          {activeFilters.map((f) => (
            <Badge
              key={f.key}
              variant="secondary"
              className="flex items-center gap-1 cursor-pointer hover:bg-muted/80 select-none"
              onClick={() => setParam(f.key, null)}
            >
              {f.label}
              <X size={11} />
            </Badge>
          ))}
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors duration-150"
            data-ocid="products.clear-filters.button"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Products grid */}
      {isLoading ? (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          data-ocid="products.loading_state"
        >
          {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((k) => (
            <div key={k} className="flex flex-col gap-3">
              <Skeleton className="aspect-[4/3] rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24" data-ocid="products.empty_state">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6">
            <Search size={28} className="text-muted-foreground" />
          </div>
          <p className="font-display font-bold text-xl uppercase tracking-tight text-foreground mb-2">
            No products found
          </p>
          <p className="text-muted-foreground text-sm mb-8 max-w-xs mx-auto">
            {searchQuery
              ? `No results for "${search.search}". Try a different search.`
              : "No products match your current filters."}
          </p>
          <Button
            variant="outline"
            onClick={clearAllFilters}
            data-ocid="products.browse-all.button"
          >
            Browse All Products
          </Button>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          data-ocid="products.list"
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
