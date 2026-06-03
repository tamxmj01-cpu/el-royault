import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { StockStatus } from "../backend";
import { useCart } from "../contexts/CartContext";

function formatPrice(price: bigint) {
  return `৳${Number(price).toLocaleString()}`;
}

export default function Cart() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } =
    useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div
        className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center"
        data-ocid="cart.empty_state"
      >
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={32} className="text-muted-foreground" />
        </div>
        <h1 className="font-display font-bold text-2xl uppercase tracking-tight text-foreground mb-2">
          Your Cart is Empty
        </h1>
        <p className="text-muted-foreground text-sm mb-8">
          Add some pieces to your collection.
        </p>
        <Button
          asChild
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide"
          data-ocid="cart.shop.primary_button"
        >
          <a href="/products">Browse Collection</a>
        </Button>
      </div>
    );
  }

  return (
    <div
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      data-ocid="cart.page"
    >
      <h1 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground mb-8">
        Your Cart ({totalItems} item{totalItems !== 1 ? "s" : ""})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, i) => {
            const effectivePrice = item.product.salePrice ?? item.product.price;
            const inStock = item.product.stockStatus === StockStatus.InStock;
            return (
              <div
                key={`${item.product.id}-${item.selectedSize}`}
                className="bg-card border border-border rounded-lg p-4 flex gap-4 transition-smooth"
                data-ocid={`cart.item.${i + 1}`}
              >
                {/* Image placeholder */}
                <div className="w-20 h-20 rounded-md bg-gradient-to-br from-primary/20 via-primary/10 to-muted flex-shrink-0 flex items-center justify-center">
                  <ShoppingBag size={20} className="text-primary/30" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-sm uppercase tracking-wide text-foreground truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Size: {item.selectedSize}
                        {!inStock && (
                          <span className="ml-2 text-destructive font-medium">
                            Out of Stock
                          </span>
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        removeItem(item.product.id, item.selectedSize)
                      }
                      className="text-muted-foreground hover:text-destructive transition-colors duration-200 flex-shrink-0 p-1"
                      aria-label="Remove item"
                      data-ocid={`cart.remove.${i + 1}.delete_button`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedSize,
                            item.quantity - 1,
                          )
                        }
                        className="w-7 h-7 rounded border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-150"
                        aria-label="Decrease quantity"
                        data-ocid={`cart.quantity-minus.${i + 1}.button`}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedSize,
                            item.quantity + 1,
                          )
                        }
                        className="w-7 h-7 rounded border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-150"
                        aria-label="Increase quantity"
                        data-ocid={`cart.quantity-plus.${i + 1}.button`}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-display font-bold text-sm text-foreground">
                        {formatPrice(effectivePrice * BigInt(item.quantity))}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-muted-foreground">
                          {formatPrice(effectivePrice)} each
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div
            className="bg-card border border-border rounded-lg p-5 sticky top-24"
            data-ocid="cart.summary.panel"
          >
            <h2 className="font-display font-bold text-sm uppercase tracking-widest text-foreground mb-4">
              Order Summary
            </h2>

            {/* Item breakdown */}
            <div className="space-y-2 text-sm mb-4">
              {items.map((item) => {
                const effectivePrice =
                  item.product.salePrice ?? item.product.price;
                return (
                  <div
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="flex justify-between gap-2"
                  >
                    <span className="text-muted-foreground truncate flex-1 min-w-0">
                      {item.product.name}{" "}
                      <span className="text-xs">×{item.quantity}</span>
                    </span>
                    <span className="font-medium flex-shrink-0">
                      {formatPrice(effectivePrice * BigInt(item.quantity))}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-border pt-3 mb-2 space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-medium text-foreground">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-xs">Calculated at checkout</span>
              </div>
            </div>

            <div className="border-t border-border pt-3 mb-5 flex justify-between">
              <span className="font-display font-bold text-sm uppercase tracking-wide">
                Total
              </span>
              <span className="font-display font-bold text-lg text-foreground">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <Button
              onClick={() => navigate({ to: "/checkout/cart" })}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide"
              data-ocid="cart.checkout.primary_button"
            >
              Proceed to Order <ArrowRight size={14} className="ml-1" />
            </Button>

            <Button
              asChild
              variant="ghost"
              size="sm"
              className="w-full mt-2 text-muted-foreground hover:text-foreground"
              data-ocid="cart.continue-shopping.button"
            >
              <a href="/products">← Continue Shopping</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
