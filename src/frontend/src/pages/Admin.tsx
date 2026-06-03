import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Lock, LogOut, Package, Search, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { OrderStatus } from "../backend";
import { useAdmin } from "../contexts/AdminContext";
import {
  useAdminLogin,
  useOrders,
  useUpdateOrderStatus,
} from "../hooks/useOrders";
import type { Order } from "../types";

// ─── Status config ────────────────────────────────────────────────────────────
const STATUS_COLORS: Record<OrderStatus, string> = {
  [OrderStatus.Pending]: "bg-amber-100 text-amber-800 border-amber-200",
  [OrderStatus.Confirmed]: "bg-primary/10 text-primary border-primary/20",
  [OrderStatus.Delivered]: "bg-green-100 text-green-800 border-green-200",
};

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${STATUS_COLORS[status]}`}
    >
      {status}
    </span>
  );
}

function formatDate(ts: bigint) {
  return new Date(Number(ts / BigInt(1_000_000))).toLocaleDateString("en-BD", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Login ────────────────────────────────────────────────────────────────────
function AdminLogin() {
  const { setToken } = useAdmin();
  const { mutate: login, isPending, isError } = useAdminLogin();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!form.email.trim()) newErrors.email = "Admin email is required.";
    if (!form.password.trim()) newErrors.password = "Password is required.";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    login(
      { email: form.email, password: form.password },
      {
        onSuccess: (token) => {
          setToken(token);
          toast.success("Welcome back, admin.");
        },
        onError: () => toast.error("Invalid credentials. Please try again."),
      },
    );
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-20" data-ocid="admin.login.page">
      <div className="text-center mb-8">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Lock size={24} className="text-primary" />
        </div>
        <h1 className="font-display font-bold text-2xl uppercase tracking-tight text-foreground">
          Admin Access
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          ROYAULT management panel
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-card border border-border rounded-xl p-6"
        data-ocid="admin.login.form"
        noValidate
      >
        <div className="space-y-1.5">
          <Label
            htmlFor="admin-email"
            className="text-xs font-bold uppercase tracking-widest"
          >
            Admin Email
          </Label>
          <Input
            id="admin-email"
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((f) => ({ ...f, email: e.target.value }));
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            placeholder="Admin email address"
            autoComplete="email"
            className={errors.email ? "border-destructive" : ""}
            data-ocid="admin.login.email_input"
          />
          {errors.email && (
            <p
              className="text-xs text-destructive"
              data-ocid="admin.login.email_field_error"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="admin-password"
            className="text-xs font-bold uppercase tracking-widest"
          >
            Password
          </Label>
          <Input
            id="admin-password"
            type="password"
            value={form.password}
            onChange={(e) => {
              setForm((f) => ({ ...f, password: e.target.value }));
              if (errors.password) setErrors((p) => ({ ...p, password: "" }));
            }}
            placeholder="Admin password"
            autoComplete="current-password"
            className={errors.password ? "border-destructive" : ""}
            data-ocid="admin.login.password_input"
          />
          {errors.password && (
            <p
              className="text-xs text-destructive"
              data-ocid="admin.login.password_field_error"
            >
              {errors.password}
            </p>
          )}
        </div>

        {isError && (
          <p
            className="text-xs text-destructive text-center"
            data-ocid="admin.login.error_state"
          >
            Invalid email or password.
          </p>
        )}

        <Button
          type="submit"
          disabled={isPending}
          className="w-full font-semibold uppercase tracking-wide"
          data-ocid="admin.login.submit_button"
        >
          {isPending ? "Logging in…" : "Login"}
        </Button>
      </form>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function AdminDashboard() {
  const { token, logout } = useAdmin();
  const { data: orders, isLoading } = useOrders(token);
  const { mutate: updateStatus, isPending: isUpdating } =
    useUpdateOrderStatus();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "All">("All");

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    if (!token) return;
    updateStatus(
      { token, orderId, status },
      {
        onSuccess: () => toast.success("Order status updated."),
        onError: (err) => toast.error(err.message),
      },
    );
  };

  const filtered = (orders ?? []).filter((o: Order) => {
    const q = search.toLowerCase();
    const matchesSearch =
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.productName.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = (orders ?? []).filter(
    (o) => o.status === OrderStatus.Pending,
  ).length;
  const confirmedCount = (orders ?? []).filter(
    (o) => o.status === OrderStatus.Confirmed,
  ).length;
  const deliveredCount = (orders ?? []).filter(
    (o) => o.status === OrderStatus.Delivered,
  ).length;

  const statCards = [
    {
      label: "Total Orders",
      count: orders?.length ?? 0,
      color: "text-foreground",
      bg: "bg-card",
      accent: "border-border",
    },
    {
      label: "Pending",
      count: pendingCount,
      color: "text-amber-600",
      bg: "bg-amber-50/60",
      accent: "border-amber-200",
    },
    {
      label: "Confirmed",
      count: confirmedCount,
      color: "text-primary",
      bg: "bg-primary/5",
      accent: "border-primary/20",
    },
    {
      label: "Delivered",
      count: deliveredCount,
      color: "text-green-600",
      bg: "bg-green-50/60",
      accent: "border-green-200",
    },
  ];

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
      data-ocid="admin.dashboard.page"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <ShieldCheck size={18} className="text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl uppercase tracking-tight text-foreground leading-none">
              Admin Dashboard
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              ROYAULT — Order Management
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={logout}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
          data-ocid="admin.logout_button"
        >
          <LogOut size={14} />
          Logout
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, count, color, bg, accent }) => (
          <div
            key={label}
            className={`${bg} border ${accent} rounded-xl p-5 text-center`}
          >
            <p className={`font-display font-bold text-3xl ${color}`}>
              {isLoading ? "—" : count}
            </p>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mt-1.5">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <Input
            placeholder="Search by ID, customer, or product…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 text-sm"
            data-ocid="admin.search_input"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as OrderStatus | "All")}
        >
          <SelectTrigger
            className="w-full sm:w-40 text-sm"
            data-ocid="admin.status_filter.select"
          >
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All" className="text-xs font-semibold">
              All Statuses
            </SelectItem>
            {Object.values(OrderStatus).map((s) => (
              <SelectItem key={s} value={s} className="text-xs">
                <StatusBadge status={s} />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Orders table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center gap-2">
          <Package size={16} className="text-primary" />
          <h2 className="font-display font-semibold text-sm uppercase tracking-widest">
            All Orders
          </h2>
          {orders && (
            <Badge variant="secondary" className="ml-auto text-xs">
              {filtered.length}{" "}
              {search || statusFilter !== "All" ? "result(s)" : "total"}
            </Badge>
          )}
        </div>

        {isLoading ? (
          <div className="p-6 space-y-3">
            {["o1", "o2", "o3", "o4", "o5"].map((k) => (
              <Skeleton key={k} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="py-16 text-center"
            data-ocid="admin.orders.empty_state"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
              <Package size={20} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              {search || statusFilter !== "All"
                ? "No orders match your search."
                : "No orders yet."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-ocid="admin.orders.table">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {[
                    "#",
                    "Order ID",
                    "Customer",
                    "Address",
                    "Product",
                    "Price",
                    "Payment",
                    "Date",
                    "Status",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((order, i) => (
                  <tr
                    key={order.id}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors duration-150"
                    data-ocid={`admin.order.item.${i + 1}`}
                  >
                    <td className="px-4 py-3.5 text-muted-foreground font-mono text-xs">
                      {i + 1}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground whitespace-nowrap">
                      {order.id.slice(0, 8).toUpperCase()}…
                    </td>
                    <td className="px-4 py-3.5 font-medium text-foreground whitespace-nowrap">
                      {order.customerName}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground max-w-[160px]">
                      <p className="truncate text-sm" title={order.address}>
                        {order.address}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 max-w-[160px]">
                      <p className="truncate text-foreground font-medium">
                        {order.productName}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Size: {order.selectedSize} · Qty:{" "}
                        {Number(order.quantity)}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold whitespace-nowrap text-foreground">
                      ৳{Number(order.price).toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap text-xs">
                      {order.paymentMethod}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <Select
                        value={order.status}
                        onValueChange={(v) =>
                          handleStatusChange(order.id, v as OrderStatus)
                        }
                        disabled={isUpdating}
                      >
                        <SelectTrigger
                          className="w-36 h-7 text-xs"
                          data-ocid={`admin.order.status_select.${i + 1}`}
                        >
                          <SelectValue>
                            <StatusBadge status={order.status} />
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(OrderStatus).map((s) => (
                            <SelectItem key={s} value={s} className="text-xs">
                              <StatusBadge status={s} />
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Page entry ───────────────────────────────────────────────────────────────
export default function Admin() {
  const { isAuthenticated } = useAdmin();
  return isAuthenticated ? <AdminDashboard /> : <AdminLogin />;
}
