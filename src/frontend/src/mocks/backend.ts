import type { backendInterface } from "../backend";
import {
  Category,
  OrderStatus,
  PaymentMethod,
  StockStatus,
  Subcategory,
} from "../backend";

export const mockBackend: backendInterface = {
  adminLogin: async (_username: string, _password: string) => ({
    __kind__: "ok" as const,
    ok: "admin-token-mock-123",
  }),

  checkAdminToken: async (_token: string) => true,

  getAllOrders: async (_token: string) => ({
    __kind__: "ok" as const,
    ok: [
      {
        id: "ORD-001",
        customerName: "Rafi Ahmed",
        status: OrderStatus.Pending,
        paymentMethod: PaymentMethod.Bkash,
        createdAt: BigInt(Date.now()),
        productId: "prod-1",
        productName: "Midnight NeckChain - Silver",
        address: "123 Dhaka Road, Dhaka",
        quantity: BigInt(1),
        price: BigInt(2500),
        selectedSize: "One Size",
      },
    ],
  }),

  getProduct: async (_id: string) => ({
    id: "prod-1",
    isLimitedOffer: false,
    subcategory: Subcategory.NeckChains,
    stockStatus: StockStatus.InStock,
    name: "Midnight NeckChain - Silver",
    isSale: false,
    sizes: ["One Size"],
    category: Category.Accessories,
    salePrice: undefined,
    rating: 4.8,
    price: BigInt(399),
    reviewCount: BigInt(42),
    variant: "Silver",
    images: [
      "https://media.discordapp.net/attachments/1349786899623055442/1498263844747739237/image.png",
    ],
  }),

  getProducts: async () => [
    // ── Accessories ───────────────────────────────────────────────
    {
      id: "prod-glasses",
      isLimitedOffer: false,
      subcategory: Subcategory.Glasses,
      stockStatus: StockStatus.OutOfStock,
      name: "Phantom Sunglasses",
      isSale: false,
      sizes: ["One Size"],
      category: Category.Accessories,
      salePrice: undefined,
      rating: 4.6,
      price: BigInt(799),
      reviewCount: BigInt(19),
      variant: "Black",
      images: [],
    },
  ],

  getProductsByCategory: async (category: Category) => {
    const all = await mockBackend.getProducts();
    return all.filter((p) => p.category === category);
  },

  getProductsBySubcategory: async (subcategory: Subcategory) => {
    const all = await mockBackend.getProducts();
    return all.filter((p) => p.subcategory === subcategory);
  },

  getSubscribers: async (_token: string) => ({
    __kind__: "ok" as const,
    ok: ["test@example.com"],
  }),

  placeOrder: async (_req) => ({
    __kind__: "ok" as const,
    ok: "ORD-" + Math.floor(Math.random() * 100000),
  }),

  subscribeNewsletter: async (_email: string) => ({
    __kind__: "ok" as const,
    ok: null,
  }),

  updateOrderStatus: async (_token, _orderId, _newStatus) => ({
    __kind__: "ok" as const,
    ok: null,
  }),

  changePassword: async (_token, _currentPassword, _newPassword) => ({
    __kind__: "ok" as const,
    ok: "Password updated successfully",
  }),

  getUserOrders: async (_token: string) => ({
    __kind__: "ok" as const,
    ok: [
      {
        id: "ORD-001",
        customerName: "Rafi Ahmed",
        status: OrderStatus.Delivered,
        paymentMethod: PaymentMethod.Bkash,
        userId: "user-1",
        createdAt: BigInt(Date.now() - 7 * 24 * 60 * 60 * 1000) * BigInt(1_000_000),
        productId: "prod-neckchains",
        productName: "Midnight Neck Chain Collection",
        address: "123 Dhaka Road, Dhaka",
        quantity: BigInt(1),
        price: BigInt(399),
        selectedSize: "One Size",
      },
      {
        id: "ORD-002",
        customerName: "Rafi Ahmed",
        status: OrderStatus.Confirmed,
        paymentMethod: PaymentMethod.Nagad,
        userId: "user-1",
        createdAt: BigInt(Date.now() - 2 * 24 * 60 * 60 * 1000) * BigInt(1_000_000),
        productId: "prod-oversized-nonprinted",
        productName: "Non-Printed Oversized",
        address: "123 Dhaka Road, Dhaka",
        quantity: BigInt(2),
        price: BigInt(399),
        selectedSize: "L",
      },
    ],
  }),

  getUserProfile: async (_token: string) => ({
    __kind__: "ok" as const,
    ok: {
      id: "user-1",
      name: "Rafi Ahmed",
      email: "rafi@example.com",
      createdAt: BigInt(Date.now()),
    },
  }),

  loginUser: async (_email: string, _password: string) => ({
    __kind__: "ok" as const,
    ok: {
      token: "mock-user-token-abc123",
      userId: "user-1",
      userName: "Rafi Ahmed",
      userEmail: _email,
    },
  }),

  logoutUser: async (_token: string) => {},

  registerUser: async (_name: string, _email: string, _password: string) => ({
    __kind__: "ok" as const,
    ok: {
      token: "mock-user-token-new123",
      userId: "user-new",
      userName: _name,
      userEmail: _email,
    },
  }),

  updateUserProfile: async (_token, _name, _newEmail) => ({
    __kind__: "ok" as const,
    ok: "Profile updated successfully",
  }),
};
