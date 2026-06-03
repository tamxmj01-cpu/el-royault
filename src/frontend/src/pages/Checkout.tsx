import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useParams, useRouter, useSearch } from "@tanstack/react-router";
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Package,
  ShoppingBag,
} from "lucide-react";
import { useMemo, useState } from "react";
import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { PaymentMethod } from "../backend";
import { useCart } from "../contexts/CartContext";
import { usePlaceOrder } from "../hooks/useOrders";
import { useProduct } from "../hooks/useProducts";
import type { CartItem } from "../types";

const PAYMENT_NUMBER = "01410096001";

const RING_IMAGES = [
  "/assets/ring-019e598e-c8f7-71e9-9b4e-f7fd65f23684.png",
  "/assets/ring_2-019e598e-c53c-71cc-af72-0f4f474d59a3.png",
  "/assets/ring_3-019e598e-c844-75ed-a739-ce68a86cfba4.png",
];

function formatPrice(price: bigint) {
  return `৳${Number(price).toLocaleString()}`;
}

function generateOrderId(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.floor(1000 + Math.random() * 9000).toString();
  return `ELR-${date}-${suffix}`;
}

// Single product checkout (from "Purchase Now")
function SingleProductCheckout({ productId }: { productId: string }) {
  const search = useSearch({ strict: false }) as {
    size?: string;
    quantity?: string;
    imageIndex?: string;
  };
  const selectedSize = search.size ?? "One Size";
  const quantity = Number(search.quantity ?? 1);
  const imageIndex = Number(search.imageIndex ?? "0");
  const { data: product, isLoading } = useProduct(productId);

  if (isLoading) return <CheckoutSkeleton />;
  if (!product)
    return (
      <div
        className="max-w-2xl mx-auto px-4 py-20 text-center"
        data-ocid="checkout.error_state"
      >
        <p className="font-display font-bold text-xl uppercase">
          Product not found
        </p>
        <Button asChild variant="outline" className="mt-6">
          <a href="/products">← Back to Shop</a>
        </Button>
      </div>
    );

  const effectivePrice = product.salePrice ?? product.price;
  const totalPrice = effectivePrice * BigInt(quantity);

  // Determine the product image to display
  const productImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : (RING_IMAGES[imageIndex] ?? RING_IMAGES[0]);

  const items: CartItem[] = [{ product, selectedSize, quantity }];

  return (
    <CheckoutForm
      items={items}
      totalPrice={totalPrice}
      isCartCheckout={false}
      productImage={productImage}
    />
  );
}

// Cart checkout (from cart page)
function CartCheckout() {
  const { items, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div
        className="max-w-2xl mx-auto px-4 py-20 text-center"
        data-ocid="checkout.empty_state"
      >
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={32} className="text-muted-foreground" />
        </div>
        <p className="font-display font-bold text-xl uppercase mb-4">
          Your cart is empty
        </p>
        <Button
          asChild
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide"
        >
          <a href="/products">Browse Collection</a>
        </Button>
      </div>
    );
  }

  return (
    <CheckoutForm items={items} totalPrice={totalPrice} isCartCheckout={true} />
  );
}

function CheckoutSkeleton() {
  return (
    <div
      className="max-w-2xl mx-auto px-4 py-10"
      data-ocid="checkout.loading_state"
    >
      <Skeleton className="h-8 w-48 mb-6" />
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

interface CheckoutFormProps {
  items: CartItem[];
  totalPrice: bigint;
  isCartCheckout: boolean;
  productImage?: string;
}

function CheckoutForm({
  items,
  totalPrice,
  isCartCheckout,
  productImage,
}: CheckoutFormProps) {
  const { mutate: placeOrder, isPending } = usePlaceOrder();
  const { clearCart } = useCart();
  const router = useRouter();

  const orderId = useMemo(() => generateOrderId(), []);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    PaymentMethod.Bkash,
  );
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmOpen, setConfirmOpen] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const firstItem = items[0];
    placeOrder(
      {
        customerName: form.customerName,
        address: form.address,
        productId: firstItem.product.id,
        productName: isCartCheckout
          ? `${items.length} items (Cart Order)`
          : firstItem.product.name,
        price: totalPrice,
        selectedSize: firstItem.selectedSize,
        quantity: BigInt(items.reduce((s, i) => s + i.quantity, 0)),
        paymentMethod,
      },
      {
        onSuccess: () => {
          setConfirmOpen(true);
        },
        onError: (err) =>
          toast.error(
            (err as Error).message || "Order failed. Please try again.",
          ),
      },
    );
  };

  const handleConfirmClose = () => {
    setConfirmOpen(false);
    clearCart();
    router.navigate({ to: "/" });
  };

  return (
    <div
      className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      data-ocid="checkout.page"
    >
      <div className="mb-8">
        <h1 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-foreground">
          Checkout
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Complete your order — {items.length} item
          {items.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Product Image */}
      {productImage && (
        <div
          className="bg-card border border-border rounded-xl p-4 mb-6 flex items-center gap-4"
          data-ocid="checkout.product-image.card"
        >
          <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
            <img
              src={productImage}
              alt={items[0]?.product.name ?? "Product"}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-bold text-sm uppercase tracking-wide text-foreground truncate">
              {items[0]?.product.name ?? "Product"}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Size: {items[0]?.selectedSize ?? "One Size"} · Qty:{" "}
              {items[0]?.quantity ?? 1}
            </p>
            <p className="font-display font-bold text-base text-primary mt-1">
              {formatPrice(totalPrice)}
            </p>
          </div>
        </div>
      )}

      {/* Generated Order ID */}
      <div className="bg-primary/5 border border-primary/30 rounded-xl p-4 mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-0.5">
            Your Order ID
          </p>
          <p className="font-mono font-bold text-base text-foreground tracking-wider">
            {orderId}
          </p>
        </div>
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Package size={18} className="text-primary" />
        </div>
      </div>

      {/* Payment Instructions */}
      <div
        className="border-2 border-primary rounded-xl p-5 mb-6"
        data-ocid="checkout.payment-instructions.panel"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
          Payment Instructions
        </p>

        {/* Method selector */}
        <div
          className="flex gap-3 mb-4"
          data-ocid="checkout.payment-method.toggle"
        >
          {[PaymentMethod.Bkash, PaymentMethod.Nagad].map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setPaymentMethod(method)}
              data-ocid={`checkout.payment-${method.toLowerCase()}.toggle`}
              className={`flex-1 py-2.5 px-4 rounded-lg border-2 text-sm font-bold uppercase tracking-wide transition-all duration-200 ${
                paymentMethod === method
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {method}
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
            Send Payment To
          </p>
          <p className="font-display font-bold text-2xl text-foreground tracking-wider">
            {PAYMENT_NUMBER}
          </p>
          <p className="text-xs text-muted-foreground">
            via{" "}
            <span className="font-semibold text-foreground">
              {paymentMethod}
            </span>
          </p>
        </div>

        <div className="mt-4 bg-destructive/5 border border-destructive/20 rounded-lg px-4 py-2.5">
          <p className="text-xs font-bold uppercase tracking-widest text-destructive">
            ⚠ Only Send Money — No bKash/Nagad verification required
          </p>
        </div>

        <Separator className="my-4" />

        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground uppercase tracking-widest">
            Amount to Send
          </p>
          <p className="font-display font-bold text-xl text-foreground">
            {formatPrice(totalPrice)}
          </p>
        </div>
      </div>

      {/* Order Summary */}
      <div
        className="bg-card border border-border rounded-xl p-4 mb-6"
        data-ocid="checkout.summary.panel"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">
          Order Summary
        </p>
        <div className="space-y-3">
          {items.map((item, i) => {
            const effectivePrice = item.product.salePrice ?? item.product.price;
            return (
              <div
                key={`${item.product.id}-${item.selectedSize}`}
                className="flex gap-3 items-center"
                data-ocid={`checkout.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-md bg-gradient-to-br from-primary/20 to-muted flex-shrink-0 flex items-center justify-center">
                  <ShoppingBag size={16} className="text-primary/40" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-xs uppercase tracking-wide truncate text-foreground">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Size: {item.selectedSize} · Qty: {item.quantity}
                  </p>
                </div>
                <p className="font-display font-bold text-sm text-foreground flex-shrink-0">
                  {formatPrice(effectivePrice * BigInt(item.quantity))}
                </p>
              </div>
            );
          })}
        </div>
        {items.length > 1 && (
          <div className="border-t border-border mt-3 pt-3 flex justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Total
            </span>
            <span className="font-display font-bold text-base text-foreground">
              {formatPrice(totalPrice)}
            </span>
          </div>
        )}
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
        data-ocid="checkout.form"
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
            data-ocid="checkout.name.input"
          />
          {errors.customerName && (
            <p
              className="text-xs text-destructive"
              data-ocid="checkout.name.field_error"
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
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            placeholder="e.g. 01712345678"
            className={errors.phone ? "border-destructive" : ""}
            data-ocid="checkout.phone.input"
          />
          {errors.phone && (
            <p
              className="text-xs text-destructive"
              data-ocid="checkout.phone.field_error"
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
            data-ocid="checkout.address.textarea"
          />
          {errors.address && (
            <p
              className="text-xs text-destructive"
              data-ocid="checkout.address.field_error"
            >
              {errors.address}
            </p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide text-sm"
          data-ocid="checkout.submit.submit_button"
        >
          {isPending ? "Placing Order..." : "Confirm Order"}
        </Button>
      </form>

      {/* Confirmation dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent
          className="max-w-sm"
          data-ocid="checkout.confirmation-modal.dialog"
        >
          <DialogHeader>
            <DialogTitle className="sr-only">Order Confirmed</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col items-center gap-3 pt-2 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 size={36} className="text-primary" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl uppercase tracking-tight text-foreground">
                Order Confirmed!
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Order ID:{" "}
                <span className="font-mono font-semibold text-foreground">
                  {orderId}
                </span>
              </p>
            </div>
          </div>

          <div className="bg-muted/50 rounded-xl p-4 mt-1">
            <p className="text-sm text-foreground text-center leading-relaxed">
              Thanks for buying from us. If you need any help, contact us.
            </p>
          </div>

          <div className="space-y-2.5 mt-1">
            <a
              href="http://instagram.com/royault_ig"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 group"
              data-ocid="checkout.confirmation-instagram.link"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                <SiInstagram size={14} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-foreground">
                  Instagram
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  @royault_ig
                </p>
              </div>
              <ExternalLink
                size={13}
                className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"
              />
            </a>

            <a
              href="http://facebook.com/royaultfb"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 group"
              data-ocid="checkout.confirmation-facebook.link"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                <SiFacebook size={14} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-foreground">
                  Facebook
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  facebook.com/royaultfb
                </p>
              </div>
              <ExternalLink
                size={13}
                className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"
              />
            </a>

            <a
              href="https://wa.me/8801812188443"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 group"
              data-ocid="checkout.confirmation-whatsapp.link"
            >
              <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center flex-shrink-0">
                <SiWhatsapp size={14} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-foreground">
                  WhatsApp
                </p>
                <p className="text-xs text-muted-foreground">+8801812188443</p>
              </div>
              <MessageCircle
                size={13}
                className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"
              />
            </a>
          </div>

          <Button
            onClick={handleConfirmClose}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide mt-2"
            data-ocid="checkout.confirmation.close_button"
          >
            Back to Home
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Checkout() {
  const params = useParams({ strict: false }) as { productId?: string };
  const productId = params.productId;

  if (productId) {
    return <SingleProductCheckout productId={productId} />;
  }
  return <CartCheckout />;
}
