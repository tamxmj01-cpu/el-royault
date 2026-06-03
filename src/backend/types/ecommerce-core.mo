module {
  public type Category = { #Accessories; #Clothes };

  public type Subcategory = {
    #Rings;
    #Bracelets;
    #NeckChains;
    #Glasses;
    #Belts;
    #Shirts;
    #OversizedTShirts;
    #Pants;
  };

  public type StockStatus = { #InStock; #OutOfStock };

  public type Product = {
    id : Text;
    name : Text;
    category : Category;
    subcategory : Subcategory;
    variant : Text;
    price : Nat;
    salePrice : ?Nat;
    isSale : Bool;
    isLimitedOffer : Bool;
    stockStatus : StockStatus;
    rating : Float;
    reviewCount : Nat;
    sizes : [Text];
    images : [Text];
  };

  public type OrderStatus = { #Pending; #Confirmed; #Delivered };

  public type PaymentMethod = { #Bkash; #Nagad };

  public type Order = {
    id : Text;
    customerName : Text;
    address : Text;
    productId : Text;
    productName : Text;
    price : Nat;
    selectedSize : Text;
    quantity : Nat;
    paymentMethod : PaymentMethod;
    status : OrderStatus;
    createdAt : Int;
    userId : ?Text;
  };

  public type PlaceOrderRequest = {
    customerName : Text;
    address : Text;
    productId : Text;
    productName : Text;
    price : Nat;
    selectedSize : Text;
    quantity : Nat;
    paymentMethod : PaymentMethod;
    userId : ?Text;
  };

  public type AdminLoginResult = { #ok : Text; #err : Text };
  public type PlaceOrderResult = { #ok : Text; #err : Text };
  public type UpdateStatusResult = { #ok; #err : Text };
  public type SubscribeResult = { #ok; #err : Text };

  // ── User types ──────────────────────────────────────────────────────────────

  public type User = {
    id : Text;
    name : Text;
    var email : Text;
    var passwordHash : Text;
    var passwordSalt : Text;
    var displayName : Text;
    createdAt : Int;
  };

  /// Rate-limiting state for a single key (email or IP).
  public type RateLimitEntry = {
    var failCount : Nat;
    var lockedUntil : Int; // nanoseconds; 0 = not locked
  };

  public type UserToken = {
    token : Text;
    userId : Text;
    userName : Text;
    userEmail : Text;
  };

  public type UserProfile = {
    id : Text;
    name : Text;
    email : Text;
    createdAt : Int;
  };

  public type UserResult = { #ok : UserToken; #err : Text };
  public type UserProfileResult = { #ok : UserProfile; #err : Text };
  public type TextResult = { #ok : Text; #err : Text };
  public type UserOrdersResult = { #ok : [Order]; #err : Text };
};
