import type {
  Category,
  Order,
  OrderStatus,
  PaymentMethod,
  PlaceOrderRequest,
  Product,
  Subcategory,
} from "../backend";

export type {
  Product,
  Order,
  OrderStatus,
  Category,
  Subcategory,
  PaymentMethod,
  PlaceOrderRequest,
};

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}
