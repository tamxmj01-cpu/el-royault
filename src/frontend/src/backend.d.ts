import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type PlaceOrderResult = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface PlaceOrderRequest {
    customerName: string;
    paymentMethod: PaymentMethod;
    userId?: string;
    productId: string;
    productName: string;
    address: string;
    quantity: bigint;
    price: bigint;
    selectedSize: string;
}
export type UserOrdersResult = {
    __kind__: "ok";
    ok: Array<Order>;
} | {
    __kind__: "err";
    err: string;
};
export type UserProfileResult = {
    __kind__: "ok";
    ok: UserProfile;
} | {
    __kind__: "err";
    err: string;
};
export type SubscribeResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface Order {
    id: string;
    customerName: string;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    userId?: string;
    createdAt: bigint;
    productId: string;
    productName: string;
    address: string;
    quantity: bigint;
    price: bigint;
    selectedSize: string;
}
export type UpdateStatusResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface UserToken {
    userName: string;
    token: string;
    userEmail: string;
    userId: string;
}
export type AdminLoginResult = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export type TextResult = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export type UserResult = {
    __kind__: "ok";
    ok: UserToken;
} | {
    __kind__: "err";
    err: string;
};
export interface Product {
    id: string;
    isLimitedOffer: boolean;
    subcategory: Subcategory;
    stockStatus: StockStatus;
    name: string;
    isSale: boolean;
    sizes: Array<string>;
    category: Category;
    salePrice?: bigint;
    rating: number;
    price: bigint;
    reviewCount: bigint;
    variant: string;
    images: Array<string>;
}
export interface UserProfile {
    id: string;
    name: string;
    createdAt: bigint;
    email: string;
}
export enum Category {
    Accessories = "Accessories",
    Clothes = "Clothes"
}
export enum OrderStatus {
    Delivered = "Delivered",
    Confirmed = "Confirmed",
    Pending = "Pending"
}
export enum PaymentMethod {
    Nagad = "Nagad",
    Bkash = "Bkash"
}
export enum StockStatus {
    OutOfStock = "OutOfStock",
    InStock = "InStock"
}
export enum Subcategory {
    NeckChains = "NeckChains",
    Belts = "Belts",
    Pants = "Pants",
    Shirts = "Shirts",
    Rings = "Rings",
    OversizedTShirts = "OversizedTShirts",
    Bracelets = "Bracelets",
    Glasses = "Glasses"
}
export interface backendInterface {
    adminLogin(email: string, password: string): Promise<AdminLoginResult>;
    changePassword(token: string, currentPassword: string, newPassword: string): Promise<TextResult>;
    checkAdminToken(token: string): Promise<boolean>;
    getAllOrders(token: string): Promise<{
        __kind__: "ok";
        ok: Array<Order>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getProduct(id: string): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getProductsBySubcategory(subcategory: Subcategory): Promise<Array<Product>>;
    getSubscribers(token: string): Promise<{
        __kind__: "ok";
        ok: Array<string>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getUserOrders(token: string): Promise<UserOrdersResult>;
    getUserProfile(token: string): Promise<UserProfileResult>;
    loginUser(email: string, password: string): Promise<UserResult>;
    logoutUser(token: string): Promise<void>;
    placeOrder(req: PlaceOrderRequest): Promise<PlaceOrderResult>;
    registerUser(name: string, email: string, password: string): Promise<UserResult>;
    subscribeNewsletter(email: string): Promise<SubscribeResult>;
    updateOrderStatus(token: string, orderId: string, newStatus: OrderStatus): Promise<UpdateStatusResult>;
    updateUserProfile(token: string, name: string, newEmail: string | null): Promise<TextResult>;
}
