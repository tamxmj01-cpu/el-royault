import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Package,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { StockStatus } from "../backend";
import { useCart } from "../contexts/CartContext";
import { useProduct } from "../hooks/useProducts";

const subcategoryLabels: Record<string, string> = {
  Rings: "Rings",
  Bracelets: "Bracelets",
  NeckChains: "Neck Chains",
  Glasses: "Glasses",
  Belts: "Belts",
  Shirts: "Shirts",
  OversizedTShirts: "Oversized T-Shirts",
  Pants: "Pants",
};

function formatPrice(price: bigint) {
  return `৳${Number(price).toLocaleString()}`;
}

function StarRating({ rating, count }: { rating: number; count: bigint }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={15}
            className={
              s <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-muted text-muted-foreground"
            }
          />
        ))}
      </div>
      <span className="text-sm font-medium text-foreground">
        {rating.toFixed(1)}
      </span>
      <span className="text-sm text-muted-foreground">
        ({Number(count)} reviews)
      </span>
    </div>
  );
}

const trustBadges = [
  { icon: ShieldCheck, label: "Secure Payment", sublabel: "Bkash & Nagad" },
  { icon: Truck, label: "Fast Delivery", sublabel: "Arrives in 2–3 Days" },
  { icon: Package, label: "Cash on Delivery", sublabel: "Available" },
];

export default function ProductDetail() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const { data: product, isLoading, error } = useProduct(productId);
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [imgIndex, setImgIndex] = useState(0);

  if (isLoading) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
        data-ocid="product-detail.loading_state"
      >
        <Skeleton className="h-5 w-28 mb-8 rounded-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Skeleton className="aspect-square rounded-xl" />
          <div className="space-y-5">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-9 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center"
        data-ocid="product-detail.error_state"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-6">
          <ShoppingBag size={28} className="text-muted-foreground" />
        </div>
        <p className="font-display font-bold text-xl uppercase tracking-tight mb-2">
          Product not found
        </p>
        <p className="text-muted-foreground text-sm mb-8">
          This product may no longer be available.
        </p>
        <Button asChild variant="outline">
          <a href="/products">← Back to Shop</a>
        </Button>
      </div>
    );
  }

  const inStock = product.stockStatus === StockStatus.InStock;
  const effectivePrice = product.salePrice ?? product.price;
  const discountPct = product.salePrice
    ? Math.round((1 - Number(product.salePrice) / Number(product.price)) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      toast.error("Please select a size.");
      return;
    }
    addItem(product, selectedSize || "One Size", quantity);
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    if (!selectedSize && product.sizes.length > 0) {
      toast.error("Please select a size.");
      return;
    }
    addItem(product, selectedSize || "One Size", quantity);
    navigate({
      to: "/checkout/$productId",
      params: { productId: product.id },
      search: { size: selectedSize || "One Size", quantity: String(quantity) },
    });
  };

  const subcategoryLabel =
    subcategoryLabels[product.subcategory] ?? product.subcategory;

  return (
    <div
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      data-ocid="product-detail.page"
    >
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <a
          href="/products"
          className="hover:text-foreground transition-colors duration-200 flex items-center gap-1.5"
          data-ocid="product-detail.back.link"
        >
          <ArrowLeft size={13} /> Shop
        </a>
        <span>/</span>
        <a
          href={`/products?subcategory=${product.subcategory}`}
          className="hover:text-foreground transition-colors duration-200"
        >
          {subcategoryLabel}
        </a>
        <span>/</span>
        <span className="text-foreground truncate max-w-[200px]">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
        {/* Image */}
        <div className="flex flex-col gap-3">
          {/* Main image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-border/50 bg-gradient-to-br from-primary/20 via-primary/8 to-muted/60">
            {product.images && product.images.length > 0 ? (
              <>
                <img
                  src={product.images[imgIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setImgIndex(
                          (imgIndex - 1 + product.images.length) %
                            product.images.length,
                        )
                      }
                      aria-label="Previous"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/90 border border-border flex items-center justify-center hover:border-primary transition-all"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setImgIndex((imgIndex + 1) % product.images.length)
                      }
                      aria-label="Next"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/90 border border-border flex items-center justify-center hover:border-primary transition-all"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-primary/20">
                <ShoppingBag size={72} strokeWidth={1.2} />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  {subcategoryLabel}
                </span>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isSale && discountPct > 0 && (
                <Badge
                  className="bg-primary text-primary-foreground font-bold uppercase text-[11px] px-2.5"
                  data-ocid="product-detail.sale-badge"
                >
                  -{discountPct}%
                </Badge>
              )}
              {product.isSale && discountPct === 0 && (
                <Badge
                  className="bg-primary text-primary-foreground font-bold uppercase text-[11px] px-2.5"
                  data-ocid="product-detail.sale-badge"
                >
                  Sale
                </Badge>
              )}
              {product.isLimitedOffer && (
                <Badge
                  className="bg-foreground text-background font-bold uppercase text-[11px] px-2.5"
                  data-ocid="product-detail.limited-badge"
                >
                  Limited
                </Badge>
              )}
            </div>

            {/* Out of stock overlay */}
            {!inStock && (
              <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
                <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground bg-background/90 px-5 py-2.5 rounded-full border border-border">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          {/* Thumbnail strip */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  type="button"
                  key={img}
                  onClick={() => setImgIndex(i)}
                  aria-label={`View ${i + 1}`}
                  className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all duration-150 ${
                    i === imgIndex
                      ? "border-primary"
                      : "border-border hover:border-primary/60"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-6">
          {/* Category + stock */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <a
              href={`/products?subcategory=${product.subcategory}`}
              className="text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors"
            >
              {subcategoryLabel}
            </a>
            {product.variant && (
              <>
                <span className="text-muted-foreground text-xs">·</span>
                <span className="text-xs text-muted-foreground font-medium">
                  {product.variant}
                </span>
              </>
            )}
            <span className="text-muted-foreground text-xs">·</span>
            {inStock ? (
              <Badge
                variant="secondary"
                className="text-[10px] font-semibold uppercase"
                data-ocid="product-detail.stock-badge"
              >
                In Stock
              </Badge>
            ) : (
              <Badge
                variant="destructive"
                className="text-[10px] font-semibold uppercase"
                data-ocid="product-detail.stock-badge"
              >
                Out of Stock
              </Badge>
            )}
          </div>

          {/* Name */}
          <h1 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <StarRating rating={product.rating} count={product.reviewCount} />

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-display font-bold text-3xl text-foreground">
              {formatPrice(effectivePrice)}
            </span>
            {product.salePrice && (
              <span className="text-lg text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
            )}
            {product.salePrice && discountPct > 0 && (
              <span className="text-sm font-bold text-primary">
                Save {discountPct}%
              </span>
            )}
          </div>

          {/* Size selector */}
          {product.sizes.length > 0 && (
            <div data-ocid="product-detail.size-selector">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Size{selectedSize ? `: ${selectedSize}` : ""}
                </p>
                {!selectedSize && (
                  <span className="text-[10px] text-primary font-semibold uppercase tracking-wide">
                    Select a size
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    disabled={!inStock}
                    className={`min-w-11 h-10 px-3 text-sm font-semibold rounded-lg border-2 transition-all duration-150 ${
                      selectedSize === size
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : "bg-background text-foreground border-border hover:border-primary hover:text-primary"
                    } disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
                    data-ocid={`product-detail.size-${size.toLowerCase()}.button`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2.5">
              Quantity
            </p>
            <div
              className="flex items-center gap-3"
              data-ocid="product-detail.quantity"
            >
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-lg border-2 border-border flex items-center justify-center text-base font-bold hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-ocid="product-detail.quantity-minus.button"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-12 text-center text-base font-bold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-9 h-9 rounded-lg border-2 border-border flex items-center justify-center text-base font-bold hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-ocid="product-detail.quantity-plus.button"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 flex-col sm:flex-row">
            <Button
              variant="outline"
              size="lg"
              onClick={handleAddToCart}
              disabled={!inStock}
              className="flex-1 font-semibold uppercase tracking-wide border-2 hover:border-primary hover:text-primary transition-colors duration-200"
              data-ocid="product-detail.add-to-cart.button"
            >
              <ShoppingBag size={16} className="mr-2" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              onClick={handleBuyNow}
              disabled={!inStock}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide transition-colors duration-200"
              data-ocid="product-detail.buy-now.primary_button"
            >
              <Zap size={16} className="mr-2" />
              Buy Now
            </Button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
            {trustBadges.map(({ icon: Icon, label, sublabel }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center gap-1"
              >
                <Icon size={16} className="text-primary" />
                <p className="text-[11px] font-semibold text-foreground leading-tight">
                  {label}
                </p>
                <p className="text-[10px] text-muted-foreground leading-tight">
                  {sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related category link */}
      <div className="mt-14 pt-8 border-t border-border flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Browse more{" "}
          <a
            href={`/products?subcategory=${product.subcategory}`}
            className="text-primary font-semibold hover:underline underline-offset-2 transition-colors"
          >
            {subcategoryLabel}
          </a>
        </p>
        <a
          href="/products"
          className="text-sm font-semibold text-foreground hover:text-primary transition-colors underline underline-offset-2"
          data-ocid="product-detail.browse-all.link"
        >
          View All Products →
        </a>
      </div>
    </div>
  );
}
