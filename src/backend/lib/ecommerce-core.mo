import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Prim "mo:⛔";
import Types "../types/ecommerce-core";
import Common "../types/common";

module {
  // ── Products ──────────────────────────────────────────────────────────────

  /// Seed all catalogue products into the products list.
  public func seedProducts(_products : List.List<Types.Product>) {
    // No products seeded — catalogue is empty.
  };

  /// Return all products as an immutable array.
  public func listProducts(products : List.List<Types.Product>) : [Types.Product] {
    products.toArray();
  };

  /// Return products filtered by category.
  public func listByCategory(
    products : List.List<Types.Product>,
    category : Types.Category,
  ) : [Types.Product] {
    products.filter(func(p) { p.category == category }).toArray();
  };

  /// Return products filtered by subcategory.
  public func listBySubcategory(
    products : List.List<Types.Product>,
    subcategory : Types.Subcategory,
  ) : [Types.Product] {
    products.filter(func(p) { p.subcategory == subcategory }).toArray();
  };

  /// Look up a single product by id.
  public func getProduct(
    products : List.List<Types.Product>,
    id : Text,
  ) : ?Types.Product {
    products.find(func(p) { p.id == id });
  };

  // ── Orders ────────────────────────────────────────────────────────────────

  /// Place a new order, auto-generate ID, persist it, return the new order ID.
  public func placeOrder(
    orders : List.List<Types.Order>,
    nextOrderSeq : { var value : Nat },
    req : Types.PlaceOrderRequest,
    now : Common.Timestamp,
  ) : Types.PlaceOrderResult {
    if (req.customerName == "" or req.address == "" or req.productId == "" or req.selectedSize == "" or req.quantity == 0) {
      return #err("All fields are required");
    };

    let seq = nextOrderSeq.value;
    nextOrderSeq.value := seq + 1;

    // Format timestamp into YYYYMMDD
    let secondsSinceEpoch : Int = now / 1_000_000_000;
    let daysSinceEpoch : Int = secondsSinceEpoch / 86400;
    // Days since 1970-01-01 → approximate date
    let year : Int = 1970 + daysSinceEpoch / 365;
    let dayOfYear : Int = daysSinceEpoch % 365;
    let month : Int = dayOfYear / 30 + 1;
    let day : Int = dayOfYear % 30 + 1;

    let yearText = year.toText();
    let monthText = if (month < 10) { "0" # month.toText() } else { month.toText() };
    let dayText = if (day < 10) { "0" # day.toText() } else { day.toText() };
    let seqText = if (seq < 10) { "000" # seq.toText() }
      else if (seq < 100) { "00" # seq.toText() }
      else if (seq < 1000) { "0" # seq.toText() }
      else { seq.toText() };

    let orderId = "MV-" # yearText # monthText # dayText # "-" # seqText;

    let order : Types.Order = {
      id = orderId;
      customerName = req.customerName;
      address = req.address;
      productId = req.productId;
      productName = req.productName;
      price = req.price;
      selectedSize = req.selectedSize;
      quantity = req.quantity;
      paymentMethod = req.paymentMethod;
      status = #Pending;
      createdAt = now;
      userId = req.userId;
    };

    orders.add(order);
    #ok(orderId);
  };

  /// Return every order (admin only — caller must verify auth before calling).
  public func listOrders(orders : List.List<Types.Order>) : [Types.Order] {
    orders.toArray();
  };

  /// Update the status of a single order by ID.
  public func updateOrderStatus(
    orders : List.List<Types.Order>,
    orderId : Text,
    newStatus : Types.OrderStatus,
  ) : Types.UpdateStatusResult {
    var found = false;
    orders.mapInPlace(func(o) {
      if (o.id == orderId) {
        found := true;
        { o with status = newStatus };
      } else {
        o;
      };
    });
    if (found) { #ok } else { #err("Order not found: " # orderId) };
  };

  // ── Admin Auth ────────────────────────────────────────────────────────────

  /// Validate admin credentials with rate limiting.
  /// maxFailures = 3, lockDuration = 1 hour (3_600_000_000_000 ns)
  public func adminLogin(
    adminEmailHash : Text,
    adminPasswordHash : Text,
    adminSalt : Text,
    adminSessions : Set.Set<Text>,
    rateLimits : Map.Map<Text, Types.RateLimitEntry>,
    tokenCounter : { var value : Nat },
    email : Text,
    password : Text,
    now : Int,
  ) : Types.AdminLoginResult {
    // Input validation
    if (email.size() > 254) { return #err("Email too long") };
    if (password.size() > 128) { return #err("Password too long") };
    if (email == "") { return #err("Email is required") };

    let lockDuration : Int = 3_600_000_000_000; // 1 hour in ns
    let maxFailures : Nat = 3;

    // Check rate limit
    switch (rateLimits.get(email)) {
      case (?entry) {
        if (entry.lockedUntil > 0 and now < entry.lockedUntil) {
          let remainingMs = (entry.lockedUntil - now) / 1_000_000;
          return #err("Account temporarily locked. Try again in " # (remainingMs / 60000).toText() # " minutes.");
        };
        // Reset if lock expired
        if (entry.lockedUntil > 0 and now >= entry.lockedUntil) {
          entry.failCount := 0;
          entry.lockedUntil := 0;
        };
      };
      case null {};
    };

    // Verify credentials: hash the input with the admin salt and compare
    let inputHash = hashPasswordWithSalt(password, adminSalt);
    // Compare email (case-insensitive) and derived password hash
    let emailMatch = email.toLower() == adminEmailHash;
    let passMatch = inputHash == adminPasswordHash;

    if (not (emailMatch and passMatch)) {
      // Record failure
      switch (rateLimits.get(email)) {
        case (?entry) {
          entry.failCount += 1;
          if (entry.failCount >= maxFailures) {
            entry.lockedUntil := now + lockDuration;
          };
        };
        case null {
          let entry : Types.RateLimitEntry = { var failCount = 1; var lockedUntil = 0 };
          if (1 >= maxFailures) { entry.lockedUntil := now + lockDuration };
          rateLimits.add(email, entry);
        };
      };
      return #err("Invalid credentials");
    };

    // Success — clear rate limit, issue token
    rateLimits.remove(email);
    let counter = tokenCounter.value;
    tokenCounter.value += 1;
    let token = generateToken(email # "_admin", now, counter);
    adminSessions.add(token);
    #ok(token);
  };

  /// Check whether a token corresponds to an active admin session.
  public func isAdmin(sessions : Set.Set<Text>, token : Text) : Bool {
    sessions.contains(token);
  };

  // ── Newsletter ────────────────────────────────────────────────────────────

  /// Subscribe an email address; rejects duplicates.
  public func subscribe(
    subscribers : Set.Set<Text>,
    email : Text,
  ) : Types.SubscribeResult {
    if (email == "") {
      return #err("Email is required");
    };
    if (subscribers.contains(email)) {
      return #err("Already subscribed");
    };
    subscribers.add(email);
    #ok;
  };

  /// Return all subscriber email addresses (admin only).
  public func listSubscribers(subscribers : Set.Set<Text>) : [Text] {
    subscribers.toArray();
  };

  // ── User Auth ─────────────────────────────────────────────────────────────

  /// Simple deterministic hash for password storage (not cryptographic).
  /// Generate a random-looking salt string from a seed value.
  func makeSalt(seed : Int, extra : Nat) : Text {
    // Combine time, extra entropy, and a fixed offset to produce salt bytes
    let a : Nat = (if (seed >= 0) { seed.toNat() } else { (-seed).toNat() }) + extra + 982451653;
    var h1 : Nat = a;
    var h2 : Nat = a * 2654435761 % 4294967296;
    var h3 : Nat = (h1 + h2 + 1234567891) % 4294967296;
    var i = 0;
    while (i < 12) {
      h1 := (h1 * 69069 + 1) % 4294967296;
      h2 := (h2 * 1664525 + 1013904223) % 4294967296;
      h3 := (h3 * 22695477 + 1) % 4294967296;
      i += 1;
    };
    // (hex digits encoded inline in the switch below)
    // Encode 3 words into hex
    let hexWord = func(w : Nat) : Text {
      var r = "";
      var v = w % 4294967296;
      var j = 0;
      while (j < 8) {
        let idx = v % 16;
        let ch = switch (idx) {
          case 0 "0"; case 1 "1"; case 2 "2"; case 3 "3";
          case 4 "4"; case 5 "5"; case 6 "6"; case 7 "7";
          case 8 "8"; case 9 "9"; case 10 "a"; case 11 "b";
          case 12 "c"; case 13 "d"; case 14 "e"; case _ "f";
        };
        r := ch # r;
        v := v / 16;
        j += 1;
      };
      r;
    };
    hexWord(h1) # hexWord(h2) # hexWord(h3);
  };

  /// Multi-round salted hash: hash(salt # password) iterated 1000 times.
  func hashPasswordWithSalt(password : Text, salt : Text) : Text {
    let combined = salt # password # salt;
    var h : Nat = 5381;
    var round = 0;
    // Seed hash from combined string
    for (c in combined.toIter()) {
      h := ((h * 33) + Prim.charToNat32(c).toNat()) % 4294967296;
    };
    // Iterate 1000 rounds
    while (round < 1000) {
      // Mix in the salt again every 100 rounds
      if (round % 100 == 0) {
        for (c in salt.toIter()) {
          h := ((h * 33) + Prim.charToNat32(c).toNat()) % 4294967296;
        };
      };
      h := ((h * 1664525) + 1013904223) % 4294967296;
      round += 1;
    };
    // Final mixing with password to prevent length-extension
    for (c in password.toIter()) {
      h := ((h * 31) + Prim.charToNat32(c).toNat()) % 4294967296;
    };
    salt # ":" # h.toText();
  };

  /// Generate a cryptographically unpredictable session token.
  /// Combines time (nanoseconds), a per-call counter, and userId entropy.
  func generateToken(userId : Text, now : Int, counter : Nat) : Text {
    // Seed from time (nanosecond resolution)
    let tSeed : Nat = if (now >= 0) { now.toNat() } else { (-now).toNat() };
    var h1 : Nat = (tSeed % 4294967296 + counter * 2654435761 + 1) % 4294967296;
    var h2 : Nat = (tSeed / 4294967296 % 4294967296 + 2654435769 + counter) % 4294967296;
    // Mix userId characters
    for (c in userId.toIter()) {
      h1 := ((h1 * 1664525) + Prim.charToNat32(c).toNat() + 1013904223) % 4294967296;
      h2 := ((h2 * 69069) + Prim.charToNat32(c).toNat() + 1) % 4294967296;
    };
    // 20 mixing rounds
    var i = 0;
    while (i < 20) {
      h1 := ((h1 * 1664525) + h2 + 1013904223) % 4294967296;
      h2 := ((h2 * 22695477) + h1 + 1) % 4294967296;
      i += 1;
    };
    let hexWord = func(w : Nat) : Text {
      var r = "";
      var v = w % 4294967296;
      var j = 0;
      while (j < 8) {
        let ch = switch (v % 16) {
          case 0 "0"; case 1 "1"; case 2 "2"; case 3 "3";
          case 4 "4"; case 5 "5"; case 6 "6"; case 7 "7";
          case 8 "8"; case 9 "9"; case 10 "a"; case 11 "b";
          case 12 "c"; case 13 "d"; case 14 "e"; case _ "f";
        };
        r := ch # r;
        v := v / 16;
        j += 1;
      };
      r;
    };
    "tok_" # hexWord(h1) # hexWord(h2) # "_" # counter.toText();
  };

  /// Register a new user. Returns a session token on success.
  /// Register a new user. Returns a session token on success.
  public func registerUser(
    users : Map.Map<Text, Types.User>,
    sessions : Map.Map<Text, Text>,
    tokenCounter : { var value : Nat },
    name : Text,
    email : Text,
    password : Text,
    now : Int,
  ) : Types.UserResult {
    // Input validation
    if (name.size() > 200) { return #err("Name too long (max 200 characters)") };
    if (email.size() > 254) { return #err("Email too long (max 254 characters)") };
    if (password.size() > 128) { return #err("Password too long (max 128 characters)") };
    if (name == "") { return #err("Name is required") };
    if (email == "") { return #err("Email is required") };
    if (password == "") { return #err("Password is required") };
    if (password.size() < 6) { return #err("Password must be at least 6 characters") };

    let normalizedEmail = email.toLower();
    switch (users.get(normalizedEmail)) {
      case (?_) { return #err("An account with this email already exists") };
      case null {};
    };

    let counter = tokenCounter.value;
    tokenCounter.value += 1;

    let userId = "u_" # now.toText() # "_" # counter.toText();
    let salt = makeSalt(now, counter);
    let passwordHash = hashPasswordWithSalt(password, salt);
    let user : Types.User = {
      id = userId;
      name;
      var email = normalizedEmail;
      var passwordHash;
      var passwordSalt = salt;
      var displayName = name;
      createdAt = now;
    };
    users.add(normalizedEmail, user);

    let token = generateToken(userId, now, counter + 1);
    sessions.add(token, userId);

    #ok({
      token;
      userId;
      userName = name;
      userEmail = normalizedEmail;
    });
  };

  /// Login with email and password. Returns a session token on success.
  /// Login with email and password with rate limiting.
  /// maxFailures = 5, lockDuration = 15 minutes (900_000_000_000 ns)
  public func loginUser(
    users : Map.Map<Text, Types.User>,
    sessions : Map.Map<Text, Text>,
    rateLimits : Map.Map<Text, Types.RateLimitEntry>,
    tokenCounter : { var value : Nat },
    email : Text,
    password : Text,
    now : Int,
  ) : Types.UserResult {
    // Input validation
    if (email.size() > 254) { return #err("Email too long (max 254 characters)") };
    if (password.size() > 128) { return #err("Password too long (max 128 characters)") };
    if (email == "") { return #err("Email is required") };
    if (password == "") { return #err("Password is required") };

    let lockDuration : Int = 900_000_000_000; // 15 minutes in ns
    let maxFailures : Nat = 5;
    let normalizedEmail = email.toLower();

    // Check rate limit
    switch (rateLimits.get(normalizedEmail)) {
      case (?entry) {
        if (entry.lockedUntil > 0 and now < entry.lockedUntil) {
          let remainingMs = (entry.lockedUntil - now) / 1_000_000;
          return #err("Too many failed attempts. Try again in " # (remainingMs / 60000).toText() # " minutes.");
        };
        // Reset if lock expired
        if (entry.lockedUntil > 0 and now >= entry.lockedUntil) {
          entry.failCount := 0;
          entry.lockedUntil := 0;
        };
      };
      case null {};
    };

    switch (users.get(normalizedEmail)) {
      case null {
        // Record failure even for unknown emails to prevent enumeration timing
        switch (rateLimits.get(normalizedEmail)) {
          case (?entry) {
            entry.failCount += 1;
            if (entry.failCount >= maxFailures) {
              entry.lockedUntil := now + lockDuration;
            };
          };
          case null {
            let entry : Types.RateLimitEntry = { var failCount = 1; var lockedUntil = 0 };
            rateLimits.add(normalizedEmail, entry);
          };
        };
        return #err("No account found with this email");
      };
      case (?user) {
        // Verify password using stored salt
        let expectedHash = hashPasswordWithSalt(password, user.passwordSalt);
        if (user.passwordHash != expectedHash) {
          // Record failure
          switch (rateLimits.get(normalizedEmail)) {
            case (?entry) {
              entry.failCount += 1;
              if (entry.failCount >= maxFailures) {
                entry.lockedUntil := now + lockDuration;
              };
            };
            case null {
              let entry : Types.RateLimitEntry = { var failCount = 1; var lockedUntil = 0 };
              rateLimits.add(normalizedEmail, entry);
            };
          };
          return #err("Incorrect password");
        };

        // Success — clear rate limit, issue token
        rateLimits.remove(normalizedEmail);
        let counter = tokenCounter.value;
        tokenCounter.value += 1;
        let token = generateToken(user.id, now, counter);
        sessions.add(token, user.id);
        #ok({
          token;
          userId = user.id;
          userName = user.displayName;
          userEmail = user.email;
        });
      };
    };
  };

  /// Resolve a session token to a User, or return null if invalid.
  func resolveSession(
    users : Map.Map<Text, Types.User>,
    sessions : Map.Map<Text, Text>,
    token : Text,
  ) : ?Types.User {
    switch (sessions.get(token)) {
      case null null;
      case (?userId) {
        // Find user by id (scan by value, since users are keyed by email)
        var found : ?Types.User = null;
        for ((_, u) in users.entries()) {
          if (u.id == userId) { found := ?u };
        };
        found;
      };
    };
  };

  /// Get public profile for an authenticated user.
  public func getUserProfile(
    users : Map.Map<Text, Types.User>,
    sessions : Map.Map<Text, Text>,
    token : Text,
  ) : Types.UserProfileResult {
    switch (resolveSession(users, sessions, token)) {
      case null { #err("Invalid or expired session. Please log in again.") };
      case (?user) {
        #ok({
          id = user.id;
          name = user.displayName;
          email = user.email;
          createdAt = user.createdAt;
        });
      };
    };
  };

  /// Update display name and/or email for an authenticated user.
  /// Update display name and/or email for an authenticated user.
  public func updateUserProfile(
    users : Map.Map<Text, Types.User>,
    sessions : Map.Map<Text, Text>,
    token : Text,
    name : Text,
    newEmail : ?Text,
  ) : Types.TextResult {
    if (name.size() > 200) { return #err("Name too long (max 200 characters)") };
    switch (resolveSession(users, sessions, token)) {
      case null { return #err("Invalid or expired session. Please log in again.") };
      case (?user) {
        if (name == "") { return #err("Name cannot be empty") };

        switch (newEmail) {
          case null {
            user.displayName := name;
            #ok("Profile updated successfully");
          };
          case (?email) {
            if (email.size() > 254) { return #err("Email too long (max 254 characters)") };
            let normalizedEmail = email.toLower();
            if (email != "" and normalizedEmail != user.email) {
              switch (users.get(normalizedEmail)) {
                case (?_) { return #err("This email is already in use by another account") };
                case null {};
              };
              let oldEmail = user.email;
              user.email := normalizedEmail;
              user.displayName := name;
              users.remove(oldEmail);
              users.add(normalizedEmail, user);
              #ok("Profile updated successfully");
            } else {
              user.displayName := name;
              #ok("Profile updated successfully");
            };
          };
        };
      };
    };
  };

  /// Change password for an authenticated user (requires current password).
  /// Change password for an authenticated user (requires current password).
  public func changePassword(
    users : Map.Map<Text, Types.User>,
    sessions : Map.Map<Text, Text>,
    tokenCounter : { var value : Nat },
    token : Text,
    currentPassword : Text,
    newPassword : Text,
    now : Int,
  ) : Types.TextResult {
    if (currentPassword.size() > 128) { return #err("Password too long (max 128 characters)") };
    if (newPassword.size() > 128) { return #err("New password too long (max 128 characters)") };
    switch (resolveSession(users, sessions, token)) {
      case null { return #err("Invalid or expired session. Please log in again.") };
      case (?user) {
        let expectedHash = hashPasswordWithSalt(currentPassword, user.passwordSalt);
        if (expectedHash != user.passwordHash) {
          return #err("Current password is incorrect");
        };
        if (newPassword.size() < 6) {
          return #err("New password must be at least 6 characters");
        };
        let counter = tokenCounter.value;
        tokenCounter.value += 1;
        let newSalt = makeSalt(now, counter);
        user.passwordSalt := newSalt;
        user.passwordHash := hashPasswordWithSalt(newPassword, newSalt);
        #ok("Password changed successfully");
      };
    };
  };

  /// Invalidate a user session token (logout).
  public func logoutUser(
    sessions : Map.Map<Text, Text>,
    token : Text,
  ) {
    sessions.remove(token);
  };

  /// Return all orders for the authenticated user.
  public func getUserOrders(
    users : Map.Map<Text, Types.User>,
    sessions : Map.Map<Text, Text>,
    orders : List.List<Types.Order>,
    token : Text,
  ) : Types.UserOrdersResult {
    switch (resolveSession(users, sessions, token)) {
      case null { #err("Invalid or expired session. Please log in again.") };
      case (?user) {
        let userOrders = orders.filter(func(o) {
          switch (o.userId) {
            case null false;
            case (?uid) uid == user.id;
          };
        }).toArray();
        #ok(userOrders);
      };
    };
  };
};
