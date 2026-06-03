import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Types "../types/ecommerce-core";
import EcommerceLib "../lib/ecommerce-core";
import Time "mo:core/Time";

mixin (
  products : List.List<Types.Product>,
  orders : List.List<Types.Order>,
  nextOrderSeq : { var value : Nat },
  adminSessions : Set.Set<Text>,
  subscribers : Set.Set<Text>,
  users : Map.Map<Text, Types.User>,
  userSessions : Map.Map<Text, Text>,
  userRateLimits : Map.Map<Text, Types.RateLimitEntry>,
  adminRateLimits : Map.Map<Text, Types.RateLimitEntry>,
  tokenCounter : { var value : Nat },
) {
  // ── Products ──────────────────────────────────────────────────────────────

  public query func getProducts() : async [Types.Product] {
    EcommerceLib.listProducts(products);
  };

  public query func getProductsByCategory(category : Types.Category) : async [Types.Product] {
    EcommerceLib.listByCategory(products, category);
  };

  public query func getProductsBySubcategory(subcategory : Types.Subcategory) : async [Types.Product] {
    EcommerceLib.listBySubcategory(products, subcategory);
  };

  public query func getProduct(id : Text) : async ?Types.Product {
    EcommerceLib.getProduct(products, id);
  };

  // ── Orders ────────────────────────────────────────────────────────────────

  public shared func placeOrder(req : Types.PlaceOrderRequest) : async Types.PlaceOrderResult {
    // Input validation for order fields
    if (req.customerName.size() > 200) { return #err("Customer name too long") };
    if (req.address.size() > 200) { return #err("Address too long") };
    EcommerceLib.placeOrder(orders, nextOrderSeq, req, Time.now());
  };

  public shared func getAllOrders(token : Text) : async { #ok : [Types.Order]; #err : Text } {
    if (not EcommerceLib.isAdmin(adminSessions, token)) {
      return #err("Unauthorized");
    };
    #ok(EcommerceLib.listOrders(orders));
  };

  public shared func updateOrderStatus(
    token : Text,
    orderId : Text,
    newStatus : Types.OrderStatus,
  ) : async Types.UpdateStatusResult {
    if (not EcommerceLib.isAdmin(adminSessions, token)) {
      return #err("Unauthorized");
    };
    EcommerceLib.updateOrderStatus(orders, orderId, newStatus);
  };

  // ── Admin Auth ────────────────────────────────────────────────────────────

  public shared func adminLogin(email : Text, password : Text) : async Types.AdminLoginResult {
    let adminEmail : Text = "tamimmahmud2209@gmail.com";
    let adminSalt : Text = "elr0y4ult_4dmin_s4lt_v1";
    // Pre-computed hash: hashPasswordWithSalt("<redacted>", adminSalt)
    let adminPassHash : Text = "elr0y4ult_4dmin_s4lt_v1:3087257063";
    EcommerceLib.adminLogin(
      adminEmail, adminPassHash, adminSalt,
      adminSessions, adminRateLimits, tokenCounter,
      email, password, Time.now(),
    );
  };

  public query func checkAdminToken(token : Text) : async Bool {
    EcommerceLib.isAdmin(adminSessions, token);
  };

  // ── Newsletter ────────────────────────────────────────────────────────────

  public shared func subscribeNewsletter(email : Text) : async Types.SubscribeResult {
    EcommerceLib.subscribe(subscribers, email);
  };

  public shared func getSubscribers(token : Text) : async { #ok : [Text]; #err : Text } {
    if (not EcommerceLib.isAdmin(adminSessions, token)) {
      return #err("Unauthorized");
    };
    #ok(EcommerceLib.listSubscribers(subscribers));
  };

  // ── User Auth ─────────────────────────────────────────────────────────────

  public shared func registerUser(name : Text, email : Text, password : Text) : async Types.UserResult {
    EcommerceLib.registerUser(users, userSessions, tokenCounter, name, email, password, Time.now());
  };

  public shared func loginUser(email : Text, password : Text) : async Types.UserResult {
    EcommerceLib.loginUser(users, userSessions, userRateLimits, tokenCounter, email, password, Time.now());
  };

  public query func getUserProfile(token : Text) : async Types.UserProfileResult {
    EcommerceLib.getUserProfile(users, userSessions, token);
  };

  public shared func updateUserProfile(token : Text, name : Text, newEmail : ?Text) : async Types.TextResult {
    EcommerceLib.updateUserProfile(users, userSessions, token, name, newEmail);
  };

  public shared func changePassword(token : Text, currentPassword : Text, newPassword : Text) : async Types.TextResult {
    EcommerceLib.changePassword(users, userSessions, tokenCounter, token, currentPassword, newPassword, Time.now());
  };

  public shared func logoutUser(token : Text) : async () {
    EcommerceLib.logoutUser(userSessions, token);
  };

  public query func getUserOrders(token : Text) : async Types.UserOrdersResult {
    EcommerceLib.getUserOrders(users, userSessions, orders, token);
  };
};
