import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ShoppingBag, Star, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { StockStatus } from "../backend";
import { useCart } from "../contexts/CartContext";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

function formatPrice(price: bigint): string {
  return `৳${Number(price).toLocaleString()}`;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={11}
          className={
            s <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-muted text-muted-foreground"
          }
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");

  const effectivePrice = product.salePrice ?? product.price;
  const inStock = product.stockStatus === StockStatus.InStock;

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      toast.error("Please select a size first.");
      return;
    }
    addItem(product, selectedSize || "One Size");
    toast.success(`${product.name} added to cart!`);
  };

  const handlePurchaseNow = () => {
    if (!selectedSize && product.sizes.length > 0) {
      toast.error("Please select a size first.");
      return;
    }
    addItem(product, selectedSize || "One Size");
    navigate({
      to: "/checkout/$productId",
      params: { productId: product.id },
      search: { size: selectedSize || "One Size", quantity: "1" },
    });
  };

  return (
    <article
      className="group bg-card border border-border rounded-lg overflow-hidden flex flex-col shadow-card hover:shadow-md transition-shadow duration-300"
      data-ocid={`product.item.${index}`}
    >
      {/* Image area */}
      <a
        href={`/products/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 via-primary/10 to-muted"
      >
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
        ) : (
          <>
            {/* Placeholder visual */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <ShoppingBag size={28} className="text-primary/40" />
              </div>
            </div>
            <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500 ease-out" />
          </>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isSale && (
            <Badge
              className="bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wide px-2 py-0.5"
              data-ocid={`product.sale-badge.${index}`}
            >
              Sale
            </Badge>
          )}
          {product.isLimitedOffer && (
            <Badge
              className="bg-foreground text-background text-[10px] font-bold uppercase tracking-wide px-2 py-0.5"
              data-ocid={`product.limited-badge.${index}`}
            >
              Limited
            </Badge>
          )}
        </div>

        {/* Stock badge */}
        {!inStock && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground bg-background/80 px-3 py-1 rounded-full border border-border">
              Out of Stock
            </span>
          </div>
        )}
      </a>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Category label */}
        <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
          {product.subcategory}
        </span>

        {/* Name */}
        <a
          href={`/products/${product.id}`}
          className="hover:text-primary transition-colors duration-200"
        >
          <h3 className="font-display font-semibold text-sm leading-snug line-clamp-2 text-foreground">
            {product.name}
          </h3>
        </a>

        {/* Rating */}
        <StarRating rating={product.rating} />

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="font-display font-bold text-base text-foreground">
            {formatPrice(effectivePrice)}
          </span>
          {product.salePrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Size selector */}
        {product.sizes.length > 0 && (
          <div>
            <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-1.5">
              Size
            </p>
            <div
              className="flex flex-wrap gap-1"
              data-ocid={`product.size-selector.${index}`}
            >
              {product.sizes.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  disabled={!inStock}
                  className={`min-w-8 h-7 px-2 text-xs font-medium rounded border transition-all duration-150 ${
                    selectedSize === size
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-border hover:border-primary hover:text-primary"
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                  data-ocid={`product.size-${size.toLowerCase()}.${index}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 mt-auto pt-1">
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddToCart}
            disabled={!inStock}
            className="flex-1 text-xs font-semibold border-border hover:border-primary hover:text-primary transition-colors duration-200"
            data-ocid={`product.add-to-cart.${index}`}
          >
            <ShoppingBag size={13} className="mr-1" />
            Add to Cart
          </Button>
          <Button
            size="sm"
            onClick={handlePurchaseNow}
            disabled={!inStock}
            className="flex-1 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
            data-ocid={`product.buy-now.${index}`}
          >
            <Zap size={13} className="mr-1" />
            Buy Now
          </Button>
        </div>
      </div>
    </article>
  );
}
