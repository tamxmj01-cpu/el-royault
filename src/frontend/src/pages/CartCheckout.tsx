import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, ShoppingBag, Smartphone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PaymentMethod, StockStatus } from "../backend";
import { useCart } from "../contexts/CartContext";
import { usePlaceOrder } from "../hooks/useOrders";

const PAYMENT_NUMBER = "01410096001";

function formatPrice(price: bigint) {
  return `৳${Number(price).toLocaleString()}`;
}

export default function CartCheckout() {
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const { mutateAsync: placeOrder, isPending } = usePlaceOrder();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
    paymentMethod: PaymentMethod.Bkash as PaymentMethod,
    transactionRef: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderIds, setOrderIds] = useState<string[]>([]);
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (items.length === 0 && !confirmOpen) {
    return (
      <div
        className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center"
        data-ocid="cart-checkout.empty_state"
      >
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <ShoppingBag size={28} className="text-muted-foreground" />
        </div>
        <h1 className="font-display font-bold text-xl uppercase tracking-tight mb-2">
          Your cart is empty
        </h1>
        <p className="text-muted-foreground text-sm mb-6">
          Add items before proceeding to checkout.
        </p>
        <Button
          asChild
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide"
          data-ocid="cart-checkout.shop.primary_button"
        >
          <a href="/products">Browse Collection</a>
        </Button>
      </div>
    );
  }

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.customerName.trim()) newErrors.customerName = "Name is required.";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!form.address.trim()) newErrors.address = "Address is required.";
    if (!form.transactionRef.trim())
      newErrors.transactionRef = "Transaction reference is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const ids = await Promise.all(
        items.map((item) => {
          const effectivePrice = item.product.salePrice ?? item.product.price;
          return placeOrder({
            customerName: `${form.customerName} (${form.phone})`,
            address: form.address,
            productId: item.product.id,
            productName: item.product.name,
            price: effectivePrice * BigInt(item.quantity),
            selectedSize: item.selectedSize,
            quantity: BigInt(item.quantity),
            paymentMethod: form.paymentMethod,
          });
        }),
      );
      setOrderIds(ids);
      setConfirmOpen(true);
      clearCart();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Order failed. Please try again.",
      );
    }
  };

  return (
    <div
      className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      data-ocid="cart-checkout.page"
    >
      <h1 className="font-display font-bold text-2xl uppercase tracking-tight text-foreground mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form — wider column */}
        <div className="lg:col-span-3 order-2 lg:order-1">
          {/* Payment instructions */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2 flex items-center gap-1.5">
              <Smartphone size={13} /> Payment Instructions
            </p>
            <p className="text-sm text-foreground mb-1">
              Send <strong>{formatPrice(totalPrice)}</strong> to:
            </p>
            <p className="font-display font-bold text-lg text-foreground">
              {PAYMENT_NUMBER}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              via Bkash or Nagad — then enter your transaction ID below.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            data-ocid="cart-checkout.form"
          >
            {/* Name */}
            <div className="space-y-1.5">
              <Label
                htmlFor="name"
                className="text-xs font-bold uppercase tracking-widest"
              >
                Full Name
              </Label>
              <Input
                id="name"
                value={form.customerName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, customerName: e.target.value }))
                }
                placeholder="Your full name"
                className={errors.customerName ? "border-destructive" : ""}
                data-ocid="cart-checkout.name.input"
              />
              {errors.customerName && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="cart-checkout.name.field_error"
                >
                  {errors.customerName}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <Label
                htmlFor="phone"
                className="text-xs font-bold uppercase tracking-widest"
              >
                Phone Number
              </Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                placeholder="01XXXXXXXXX"
                className={errors.phone ? "border-destructive" : ""}
                data-ocid="cart-checkout.phone.input"
              />
              {errors.phone && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="cart-checkout.phone.field_error"
                >
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <Label
                htmlFor="address"
                className="text-xs font-bold uppercase tracking-widest"
              >
                Delivery Address
              </Label>
              <Textarea
                id="address"
                value={form.address}
                onChange={(e) =>
                  setForm((f) => ({ ...f, address: e.target.value }))
                }
                placeholder="Full delivery address including district"
                rows={3}
                className={errors.address ? "border-destructive" : ""}
                data-ocid="cart-checkout.address.textarea"
              />
              {errors.address && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="cart-checkout.address.field_error"
                >
                  {errors.address}
                </p>
              )}
            </div>

            {/* Payment method */}
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest">
                Payment Method
              </Label>
              <RadioGroup
                value={form.paymentMethod}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, paymentMethod: v as PaymentMethod }))
                }
                className="flex gap-4"
                data-ocid="cart-checkout.payment-method.radio"
              >
                {[PaymentMethod.Bkash, PaymentMethod.Nagad].map((method) => (
                  <div key={method} className="flex items-center gap-2">
                    <RadioGroupItem
                      value={method}
                      id={`cart-payment-${method}`}
                      data-ocid={`cart-checkout.payment-${method.toLowerCase()}.radio`}
                    />
                    <Label
                      htmlFor={`cart-payment-${method}`}
                      className="text-sm font-medium cursor-pointer"
                    >
                      {method}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Transaction ref */}
            <div className="space-y-1.5">
              <Label
                htmlFor="transactionRef"
                className="text-xs font-bold uppercase tracking-widest"
              >
                Transaction ID
              </Label>
              <Input
                id="transactionRef"
                value={form.transactionRef}
                onChange={(e) =>
                  setForm((f) => ({ ...f, transactionRef: e.target.value }))
                }
                placeholder="Transaction reference from Bkash/Nagad"
                className={errors.transactionRef ? "border-destructive" : ""}
                data-ocid="cart-checkout.transaction-ref.input"
              />
              {errors.transactionRef && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="cart-checkout.transaction-ref.field_error"
                >
                  {errors.transactionRef}
                </p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isPending}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide"
              data-ocid="cart-checkout.submit.submit_button"
            >
              {isPending
                ? "Placing Orders..."
                : `Confirm Order — ${formatPrice(totalPrice)}`}
            </Button>

            <Button
              asChild
              variant="ghost"
              size="sm"
              className="w-full text-muted-foreground hover:text-foreground"
              data-ocid="cart-checkout.back.button"
            >
              <a href="/cart">← Back to Cart</a>
            </Button>
          </form>
        </div>

        {/* Order summary — sidebar */}
        <div className="lg:col-span-2 order-1 lg:order-2">
          <div
            className="bg-card border border-border rounded-lg p-5 lg:sticky lg:top-24"
            data-ocid="cart-checkout.summary.panel"
          >
            <h2 className="font-display font-bold text-xs uppercase tracking-widest text-foreground mb-4">
              Order Summary
            </h2>

            <div className="space-y-3 mb-4">
              {items.map((item, i) => {
                const effectivePrice =
                  item.product.salePrice ?? item.product.price;
                const inStock =
                  item.product.stockStatus === StockStatus.InStock;
                return (
                  <div
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="flex gap-3"
                    data-ocid={`cart-checkout.item.${i + 1}`}
                  >
                    <div className="w-10 h-10 rounded bg-gradient-to-br from-primary/20 to-muted flex items-center justify-center flex-shrink-0">
                      <ShoppingBag size={14} className="text-primary/30" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-semibold text-xs uppercase tracking-wide truncate text-foreground">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.selectedSize} · Qty: {item.quantity}
                        {!inStock && (
                          <span className="text-destructive ml-1">
                            · Out of Stock
                          </span>
                        )}
                      </p>
                    </div>
                    <p className="font-bold text-xs text-foreground flex-shrink-0">
                      {formatPrice(effectivePrice * BigInt(item.quantity))}
                    </p>
                  </div>
                );
              })}
            </div>

            <Separator className="my-3" />

            <div className="flex justify-between text-sm mb-1">
              <span className="text-muted-foreground">
                Subtotal ({totalItems} items)
              </span>
              <span className="font-medium">{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground mb-4">
              <span>Shipping</span>
              <span className="text-xs">Calculated</span>
            </div>

            <Separator className="mb-3" />

            <div className="flex justify-between">
              <span className="font-display font-bold text-sm uppercase tracking-wide">
                Total
              </span>
              <span className="font-display font-bold text-base text-foreground">
                {formatPrice(totalPrice)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent
          className="max-w-sm text-center"
          data-ocid="cart-checkout.confirmation-modal.dialog"
        >
          <DialogHeader>
            <DialogTitle className="text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 size={36} className="text-primary" />
                </div>
                <span className="font-display font-bold text-xl uppercase tracking-tight">
                  Order Confirmed!
                </span>
              </div>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 mt-2">
            <p className="text-sm text-muted-foreground">
              {orderIds.length === 1
                ? "Your order has been placed successfully."
                : `${orderIds.length} orders placed successfully.`}
            </p>
            <div className="bg-muted rounded-lg p-3 text-left space-y-1">
              <p className="text-xs text-muted-foreground mb-1">
                Order ID{orderIds.length > 1 ? "s" : ""}
              </p>
              {orderIds.map((id, idx) => (
                <p
                  key={id}
                  className="font-mono text-xs font-semibold text-foreground break-all"
                >
                  {orderIds.length > 1 ? `${idx + 1}. ` : ""}
                  {id}
                </p>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              We'll process your order shortly. Thank you for shopping with EL
              ROYAULT!
            </p>
            <Button
              onClick={() => {
                setConfirmOpen(false);
                navigate({ to: "/" });
              }}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide mt-2"
              data-ocid="cart-checkout.confirmation.close_button"
            >
              Continue Shopping
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
