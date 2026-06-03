import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Hash,
  Package,
  ShoppingBag,
} from "lucide-react";
import { useEffect, useState } from "react";
import { OrderStatus } from "../backend";
import { useUser } from "../contexts/UserContext";
import { useUserOrders } from "../hooks/useOrders";
import type { Order } from "../types";

function formatDate(createdAt: bigint): string {
  const ms = Number(createdAt) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatPrice(price: bigint): string {
  return `৳${Number(price).toLocaleString()}`;
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const config = {
    [OrderStatus.Pending]: "bg-amber-100 text-amber-800 border-amber-200",
    [OrderStatus.Confirmed]: "bg-blue-100 text-blue-800 border-blue-200",
    [OrderStatus.Delivered]:
      "bg-emerald-100 text-emerald-800 border-emerald-200",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config[status]}`}
    >
      {status}
    </span>
  );
}

function OrderCard({ order, index }: { order: Order; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      data-ocid={`order_history.item.${index + 1}`}
      className="bg-card border border-border rounded-xl overflow-hidden transition-shadow duration-200 hover:shadow-md"
    >
      {/* Card Header — always visible */}
      <button
        type="button"
        className="w-full text-left px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        data-ocid={`order_history.toggle.${index + 1}`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Hash className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          <span className="font-mono text-xs text-foreground truncate max-w-[160px] sm:max-w-[200px]">
            {order.id}
          </span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{formatDate(order.createdAt)}</span>
        </div>

        <div className="flex-shrink-0">
          <StatusBadge status={order.status} />
        </div>

        <div className="flex-shrink-0 ml-auto text-muted-foreground">
          {expanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </div>
      </button>

      {/* Expanded Details */}
      {expanded && (
        <div
          className="border-t border-border px-5 py-4 space-y-4"
          data-ocid={`order_history.detail.${index + 1}`}
        >
          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 font-semibold text-foreground">
                    Product
                  </th>
                  <th className="text-left py-2 pr-4 font-semibold text-foreground">
                    Size
                  </th>
                  <th className="text-right py-2 pr-4 font-semibold text-foreground">
                    Qty
                  </th>
                  <th className="text-right py-2 font-semibold text-foreground">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 pr-4 text-foreground font-medium">
                    {order.productName}
                  </td>
                  <td className="py-3 pr-4 text-muted-foreground">
                    {order.selectedSize || "—"}
                  </td>
                  <td className="py-3 pr-4 text-right text-muted-foreground">
                    {Number(order.quantity)}
                  </td>
                  <td className="py-3 text-right text-foreground">
                    {formatPrice(order.price)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Order Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm">
            <div className="space-y-1">
              <span className="text-muted-foreground block">
                Delivery Address
              </span>
              <span className="text-foreground">{order.address}</span>
            </div>
            <div className="space-y-1">
              <span className="text-muted-foreground block">
                Payment Method
              </span>
              <span className="text-foreground font-medium">
                {order.paymentMethod}
              </span>
            </div>
          </div>

          {/* Order Total */}
          <div className="flex justify-end pt-2 border-t border-border">
            <div className="text-right">
              <span className="text-muted-foreground text-sm mr-3">
                Order Total
              </span>
              <span className="text-foreground font-bold text-lg">
                {formatPrice(order.price * order.quantity)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-card border border-border rounded-xl px-5 py-4 space-y-3">
      <div className="flex items-center gap-4">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-5 w-20 rounded-full ml-auto" />
      </div>
    </div>
  );
}

export default function ProfileHistory() {
  const { isLoggedIn, isAuthLoading, token } = useUser();
  const navigate = useNavigate();
  const { data: orders, isLoading } = useUserOrders(token);

  useEffect(() => {
    if (!isAuthLoading && !isLoggedIn) {
      navigate({ to: "/auth" });
    }
  }, [isAuthLoading, isLoggedIn, navigate]);

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading your orders…</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) return null;

  // Sort newest first
  const sorted = orders
    ? [...orders].sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    : [];

  return (
    <main className="min-h-screen bg-background" data-ocid="order_history.page">
      {/* Page Header */}
      <section className="bg-card border-b border-border py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <Package className="w-5 h-5 text-primary" />
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              Your Account
            </span>
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground">
            Order History
          </h1>
          <p className="mt-1.5 text-muted-foreground text-sm">
            Track all your past purchases from ROYAULT.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="space-y-3" data-ocid="order_history.loading_state">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20 text-center"
            data-ocid="order_history.empty_state"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-5">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-display font-semibold text-foreground mb-2">
              No orders yet
            </h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              Looks like you haven't made any purchases. Start exploring our
              collection!
            </p>
            <Button asChild data-ocid="order_history.shop_button">
              <Link to="/products">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="order_history.list">
            <p className="text-sm text-muted-foreground mb-4">
              {sorted.length} order{sorted.length !== 1 ? "s" : ""} found
            </p>
            {sorted.map((order, idx) => (
              <OrderCard key={order.id} order={order} index={idx} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
