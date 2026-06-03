import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Types "types/ecommerce-core";
import EcommerceMixin "mixins/ecommerce-core-api";



actor {
  let products = List.empty<Types.Product>();
  let orders = List.empty<Types.Order>();
  let nextOrderSeq = { var value : Nat = 0 };
  let adminSessions = Set.empty<Text>();
  let subscribers = Set.empty<Text>();
  let users = Map.empty<Text, Types.User>();
  let userSessions = Map.empty<Text, Text>();
  // Rate limiting maps
  let userRateLimits = Map.empty<Text, Types.RateLimitEntry>();
  let adminRateLimits = Map.empty<Text, Types.RateLimitEntry>();
  // Monotonic counter for token/salt generation
  let tokenCounter = { var value : Nat = 0 };

  // Ensure products list is always empty — wipes any previously persisted data on upgrade.
  products.clear();

  include EcommerceMixin(
    products, orders, nextOrderSeq,
    adminSessions, subscribers,
    users, userSessions,
    userRateLimits, adminRateLimits,
    tokenCounter,
  );
};
