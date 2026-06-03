import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import { AdminProvider } from "./contexts/AdminContext";
import { CartProvider } from "./contexts/CartContext";
import { UserProvider } from "./contexts/UserContext";

// Lazy pages
const HomePage = lazy(() => import("./pages/Home"));
const ProductsPage = lazy(() => import("./pages/Products"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetail"));
const CartPage = lazy(() => import("./pages/Cart"));
const CheckoutPage = lazy(() => import("./pages/Checkout"));
const CartCheckoutPage = lazy(() => import("./pages/CartCheckout"));
const AdminPage = lazy(() => import("./pages/Admin"));
const AuthPage = lazy(() => import("./pages/Auth"));
const PrivacyPage = lazy(() => import("./pages/Privacy"));
const ReturnsPage = lazy(() => import("./pages/Returns"));
const ShippingPage = lazy(() => import("./pages/Shipping"));
const ProfileHistoryPage = lazy(() => import("./pages/ProfileHistory"));
const ProfileSettingsPage = lazy(() => import("./pages/ProfileSettings"));

const rootRoute = createRootRoute({
  component: () => (
    <UserProvider>
      <CartProvider>
        <AdminProvider>
          <Layout>
            <Suspense
              fallback={
                <div className="flex items-center justify-center min-h-[40vh]">
                  <span className="text-muted-foreground text-sm">
                    Loading...
                  </span>
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </Layout>
        </AdminProvider>
      </CartProvider>
    </UserProvider>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: ProductsPage,
});
const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/$productId",
  component: ProductDetailPage,
});
const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: CartPage,
});
const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout/$productId",
  component: CheckoutPage,
});
const checkoutCartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: CheckoutPage,
});
const cartCheckoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout/cart",
  component: CartCheckoutPage,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});
const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy",
  component: PrivacyPage,
});
const returnsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/returns",
  component: ReturnsPage,
});
const shippingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shipping",
  component: ShippingPage,
});
const profileHistoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/history",
  component: ProfileHistoryPage,
});
const profileSettingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/settings",
  component: ProfileSettingsPage,
});
const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/auth/$mode",
  component: AuthPage,
});
const authBaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/auth",
  component: AuthPage,
});
const routeTree = rootRoute.addChildren([
  homeRoute,
  productsRoute,
  productDetailRoute,
  cartRoute,
  checkoutRoute,
  checkoutCartRoute,
  cartCheckoutRoute,
  adminRoute,
  privacyRoute,
  returnsRoute,
  shippingRoute,
  authRoute,
  authBaseRoute,
  profileHistoryRoute,
  profileSettingsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
