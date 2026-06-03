import { Badge } from "@/components/ui/badge";
import {
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useUser } from "../contexts/UserContext";

interface DropdownItem {
  label: string;
  href: string;
}

interface NavDropdown {
  label: string;
  items: DropdownItem[];
}

const navDropdowns: NavDropdown[] = [
  {
    label: "Clothes",
    items: [
      { label: "Shirts", href: "/products?subcategory=Shirts" },
      {
        label: "Oversized T-Shirts",
        href: "/products?subcategory=OversizedTShirts",
      },
      { label: "Pants", href: "/products?subcategory=Pants" },
    ],
  },
];

function NavDropdownMenu({ dropdown }: { dropdown: NavDropdown }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      data-ocid={`nav.${dropdown.label.toLowerCase()}.dropdown_menu`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors duration-200 py-1"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {dropdown.label}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50 py-1 animate-in fade-in slide-in-from-top-2 duration-150">
          {dropdown.items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors duration-150"
              data-ocid={`nav.${item.label.toLowerCase().replace(/\s+/g, "-")}.link`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function ProfileDropdown({ isAdmin }: { isAdmin: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { name, email, logout } = useUser();

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handleLogout() {
    setOpen(false);
    logout();
    window.location.href = "/";
  }

  return (
    <div ref={ref} className="relative" data-ocid="nav.profile.dropdown_menu">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="p-2 text-foreground hover:text-primary transition-colors duration-200 rounded-md hover:bg-muted flex items-center gap-1.5"
        aria-label="Profile menu"
        aria-expanded={open}
        data-ocid="nav.profile.toggle"
      >
        <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
          <User size={15} className="text-primary" />
        </div>
        <span className="hidden sm:inline text-xs font-medium max-w-[80px] truncate">
          {name || "Account"}
        </span>
        <ChevronDown
          size={12}
          className={`hidden sm:block text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-card border border-border rounded-xl shadow-lg z-50 py-1.5 animate-in fade-in slide-in-from-top-2 duration-150">
          {/* User info header */}
          <div className="px-4 py-2.5 border-b border-border mb-1">
            <p className="text-sm font-semibold text-foreground truncate">
              {name}
            </p>
            <p className="text-xs text-muted-foreground truncate">{email}</p>
          </div>

          <a
            href="/profile/settings"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors duration-150"
            data-ocid="nav.profile.settings.link"
          >
            <Settings size={15} className="text-muted-foreground" />
            Settings
          </a>
          <a
            href="/profile/history"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors duration-150"
            data-ocid="nav.profile.history.link"
          >
            <ShoppingBag size={15} className="text-muted-foreground" />
            Order History
          </a>

          {/* Admin panel link — only visible for admin email */}
          {isAdmin && (
            <a
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-primary hover:bg-primary/5 transition-colors duration-150 border-t border-border mt-1"
              data-ocid="nav.profile.admin.link"
            >
              <ShieldCheck size={15} className="text-primary" />
              Admin Panel
            </a>
          )}

          <div className="border-t border-border mt-1 pt-1">
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-destructive hover:bg-destructive/10 transition-colors duration-150"
              data-ocid="nav.profile.logout_button"
            >
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const { totalItems } = useCart();
  const { isLoggedIn, logout, isAdmin } = useUser();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  function handleMobileLogout() {
    setMobileMenuOpen(false);
    logout();
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/"
            className="font-display font-bold text-lg tracking-tight text-foreground hover:text-primary transition-colors duration-200 flex-shrink-0"
            data-ocid="nav.logo.link"
          >
            ROYAULT
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="/products"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              data-ocid="nav.shop-all.link"
            >
              Shop All
            </a>
            {navDropdowns.map((d) => (
              <NavDropdownMenu key={d.label} dropdown={d} />
            ))}
            <a
              href="/products?sort=new"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
              data-ocid="nav.new-arrivals.link"
            >
              New Arrivals
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-1">
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="border border-input rounded-md px-3 py-1.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-48 sm:w-64"
                  data-ocid="nav.search.input"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="p-1.5 text-muted-foreground hover:text-foreground transition-colors duration-200"
                  aria-label="Close search"
                  data-ocid="nav.search.close_button"
                >
                  <X size={16} />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="p-2 text-foreground hover:text-primary transition-colors duration-200 rounded-md hover:bg-muted"
                aria-label="Open search"
                data-ocid="nav.search.open_modal_button"
              >
                <Search size={18} />
              </button>
            )}

            {/* Cart */}
            <a
              href="/cart"
              className="relative p-2 text-foreground hover:text-primary transition-colors duration-200 rounded-md hover:bg-muted"
              aria-label={`Cart, ${totalItems} items`}
              data-ocid="nav.cart.link"
            >
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <Badge
                  className="absolute -top-0.5 -right-0.5 h-5 min-w-5 flex items-center justify-center p-0 text-[10px] font-bold bg-primary text-primary-foreground border-0"
                  data-ocid="nav.cart.badge"
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </Badge>
              )}
            </a>

            {/* Hidden admin icon — ONLY for admin email, desktop */}
            {isAdmin && (
              <a
                href="/admin"
                className="hidden sm:flex p-2 text-primary hover:text-primary/80 transition-colors duration-200 rounded-md hover:bg-primary/8"
                aria-label="Admin dashboard"
                title="Admin Dashboard"
                data-ocid="nav.admin.link"
              >
                <ShieldCheck size={18} />
              </a>
            )}

            {/* Auth: Login/Register OR Profile icon */}
            {isLoggedIn ? (
              <ProfileDropdown isAdmin={isAdmin} />
            ) : (
              <div className="hidden sm:flex items-center gap-1 ml-1">
                <a
                  href="/auth"
                  className="px-3 py-1.5 text-xs font-medium text-foreground hover:text-primary border border-border hover:border-primary rounded-full transition-colors duration-200"
                  data-ocid="nav.login.link"
                >
                  Login
                </a>
                <a
                  href="/auth/signup"
                  className="px-3 py-1.5 text-xs font-semibold bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors duration-200"
                  data-ocid="nav.register.link"
                >
                  Register
                </a>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-2 text-foreground hover:text-primary transition-colors duration-200 rounded-md hover:bg-muted ml-1"
              aria-label="Toggle menu"
              data-ocid="nav.mobile-menu.toggle"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-1 animate-in slide-in-from-top-2 duration-200">
            <a
              href="/products"
              className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted hover:text-primary rounded-md transition-colors duration-150"
              onClick={() => setMobileMenuOpen(false)}
              data-ocid="nav.mobile.shop-all.link"
            >
              Shop All
            </a>
            <a
              href="/products?sort=new"
              className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-muted hover:text-primary rounded-md transition-colors duration-150"
              onClick={() => setMobileMenuOpen(false)}
              data-ocid="nav.mobile.new-arrivals.link"
            >
              New Arrivals
            </a>
            <div className="px-3 pt-2 pb-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                Clothes
              </p>
              {navDropdowns[0].items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 pl-2 text-sm text-foreground hover:text-primary transition-colors duration-150"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Mobile auth section */}
            {isLoggedIn ? (
              <div className="px-3 pt-3 pb-2 border-t border-border mt-1 space-y-1">
                <a
                  href="/profile/settings"
                  className="flex items-center gap-2 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors duration-150"
                  onClick={() => setMobileMenuOpen(false)}
                  data-ocid="nav.mobile.settings.link"
                >
                  <Settings size={15} /> Settings
                </a>
                <a
                  href="/profile/history"
                  className="flex items-center gap-2 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors duration-150"
                  onClick={() => setMobileMenuOpen(false)}
                  data-ocid="nav.mobile.history.link"
                >
                  <ShoppingBag size={15} /> Order History
                </a>
                {/* Admin link in mobile menu — only for admin */}
                {isAdmin && (
                  <a
                    href="/admin"
                    className="flex items-center gap-2 py-2 text-sm font-semibold text-primary transition-colors duration-150"
                    onClick={() => setMobileMenuOpen(false)}
                    data-ocid="nav.mobile.admin.link"
                  >
                    <ShieldCheck size={15} /> Admin Panel
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleMobileLogout}
                  className="flex items-center gap-2 py-2 text-sm font-medium text-destructive transition-colors duration-150 w-full"
                  data-ocid="nav.mobile.logout_button"
                >
                  <LogOut size={15} /> Logout
                </button>
              </div>
            ) : (
              <div className="px-3 pt-3 pb-2 flex gap-2 border-t border-border mt-1">
                <a
                  href="/auth"
                  className="flex-1 text-center py-2 text-sm font-medium text-foreground border border-border hover:border-primary hover:text-primary rounded-full transition-colors duration-150"
                  onClick={() => setMobileMenuOpen(false)}
                  data-ocid="nav.mobile.login.link"
                >
                  Login
                </a>
                <a
                  href="/auth/signup"
                  className="flex-1 text-center py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors duration-150"
                  onClick={() => setMobileMenuOpen(false)}
                  data-ocid="nav.mobile.register.link"
                >
                  Register
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
