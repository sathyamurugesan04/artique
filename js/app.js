/**
 * Artique — front-end demo state (localStorage) + utilities
 * Static prototype: no backend, no secrets, no real payments.
 */
(() => {
  "use strict";

  const KEYS = {
    THEME: "artique-theme",
    LANG: "artique-lang",
    SESSION: "artique-session",
    USERS: "artique-users",
    CART: "artique-cart",
    WISHLIST: "artique-wishlist",
    ORDERS: "artique-orders",
    BOOKINGS: "artique-bookings",
    NOTIFS: "artique-notifs",
    PRODUCTS: "artique-products",
    POSTS: "artique-posts",
  };

  const CATEGORIES = [
    { id: "pottery", label: "Pottery" },
    { id: "handloom", label: "Handloom" },
    { id: "paintings", label: "Paintings" },
    { id: "jewelry", label: "Jewelry" },
    { id: "woodcrafts", label: "Wood Crafts" },
    { id: "embroidery", label: "Embroidery" },
    { id: "homedecor", label: "Home Decor" },
    { id: "gifts", label: "Handmade Gifts" },
  ];

  const FALLBACK_IMG = "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&h=450&q=80";

  const DEMO = {
    users: [
      { id: "u1", role: "user", name: "Asha", email: "user@artique.demo", password: "123456", location: "Chennai" },
      { id: "a1", role: "artisan", name: "Maya Chen", email: "artisan@artique.demo", password: "123456", location: "Chennai", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&h=450&q=80" },
      { id: "a2", role: "artisan", name: "James Okafor", email: "james@artique.demo", password: "123456", location: "Chennai", image: "https://images.unsplash.com/photo-1610701596007-11502861afaa?auto=format&fit=crop&w=600&h=450&q=80" },
      { id: "a3", role: "artisan", name: "Elena Rossi", email: "elena@artique.demo", password: "123456", location: "Chennai", image: "https://images.unsplash.com/photo-1606293459207-06df8b871239?auto=format&fit=crop&w=600&h=450&q=80" },
      { id: "admin", role: "admin", name: "Admin", email: "admin@artique.demo", password: "123456", location: "HQ" },
    ],
    products: [
      { id: 1, name: "Handwoven Basket", artisanId: "a1", artisan: "Maya Chen", category: "handloom", price: 45, rating: 4.8, stock: 12, featured: true, trending: true, image: "images/handwoven-basket.jpg", description: "Natural fiber basket handwoven using traditional techniques. Perfect for storage or display." },
      { id: 2, name: "Ceramic Vase", artisanId: "a1", artisan: "James Okafor", category: "pottery", price: 68, rating: 4.9, stock: 5, featured: true, trending: true, image: "images/ceramic-vase.jpg", description: "Wheel-thrown stoneware vase with a matte glaze finish. Each piece is unique." },
      { id: 3, name: "Walnut Cutting Board", artisanId: "a1", artisan: "Elena Rossi", category: "woodcrafts", price: 85, rating: 4.7, stock: 7, featured: true, trending: false, image: "images/walnut-cutting-board.jpg", description: "Solid walnut board, hand-sanded and finished with food-safe oil." },
      { id: 4, name: "Indigo Scarf", artisanId: "a1", artisan: "Maya Chen", category: "handloom", price: 52, rating: 4.6, stock: 8, featured: false, trending: true, image: "images/indigo-scarf.jpg", description: "Plant-dyed cotton scarf in deep indigo. Soft, lightweight, and colorfast." },
      { id: 5, name: "Stoneware Bowl Set", artisanId: "a1", artisan: "James Okafor", category: "pottery", price: 120, rating: 5.0, stock: 3, featured: false, trending: false, image: "images/stoneware-bowl-set.jpg", description: "Set of three nesting bowls with dishwasher-safe glaze, ideal for everyday use." },
      { id: 6, name: "Handmade Silver Pendant", artisanId: "a1", artisan: "Nila Rao", category: "jewelry", price: 95, rating: 4.7, stock: 10, featured: true, trending: false, image: "images/silver-pendant.jpg", description: "Minimal silver pendant inspired by traditional motifs. Hand-finished and lightweight." },
      { id: 7, name: "Embroidery Cushion Cover", artisanId: "a1", artisan: "Sofia Reyes", category: "embroidery", price: 38, rating: 4.5, stock: 20, featured: false, trending: true, image: "images/embroidery-cushion-cover.jpg", description: "Hand-embroidered cushion cover with vibrant threadwork. Fits 16\" inserts." },
      { id: 8, name: "Mini Watercolor Landscape", artisanId: "a1", artisan: "Ravi Kumar", category: "paintings", price: 60, rating: 4.8, stock: 6, featured: true, trending: false, image: "images/mini-watercolor-landscape.jpg", description: "Original watercolor painting on cotton paper, signed by the artist." },
    ],
    posts: [
      { id: "p1", title: "Behind the Wheel: Modern Pottery", tag: "Story", date: "2026-05-10", hero: "https://images.unsplash.com/photo-1600021665893-9c8646b5a374?auto=format&fit=crop&w=1000&h=600&q=80", excerpt: "A peek into glazing, firing, and the calm rhythm of the wheel." },
      { id: "p2", title: "Handloom Heritage: Threads that Travel", tag: "Community", date: "2026-05-18", hero: "https://images.unsplash.com/photo-1610116306796-6ebd30d77fa3?auto=format&fit=crop&w=1000&h=600&q=80", excerpt: "How local weavers preserve patterns and pass them forward." },
      { id: "p3", title: "Artique Weekend Pop-up Event", tag: "Event", date: "2026-06-02", hero: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1000&h=600&q=80", excerpt: "Meet artisans, try workshops, and discover new collections." },
    ],
  };

  const I18N = {
    en: {
      brand: "Artique",
      nav_home: "Home",
      nav_marketplace: "Marketplace",
      nav_workshops: "Workshops",
      nav_community: "Community",
      nav_support: "Support",
      nav_dashboard: "Dashboard",
      nav_admin: "Admin",
      nav_cart: "Cart",
      nav_signin: "Sign In",
      nav_signout: "Sign Out",
      nav_language: "Language",
      nav_darkmode: "Dark mode",
      toast_added_cart: "Added to cart",
      toast_added_wishlist: "Saved to wishlist",
      toast_removed_wishlist: "Removed from wishlist",
      toast_checkout_done: "Order placed! Tracking enabled (demo).",
    },
    ta: {
      brand: "ஆர்டீக்",
      nav_home: "முகப்பு",
      nav_marketplace: "சந்தை",
      nav_workshops: "பயிற்சிகள்",
      nav_community: "சமூகம்",
      nav_support: "ஆதரவு",
      nav_dashboard: "டாஷ்போர்டு",
      nav_admin: "நிர்வாகம்",
      nav_cart: "கார்ட்",
      nav_signin: "உள்நுழை",
      nav_signout: "வெளியேறு",
      nav_language: "மொழி",
      nav_darkmode: "இருள் நிலை",
      toast_added_cart: "கார்ட்டில் சேர்க்கப்பட்டது",
      toast_added_wishlist: "விருப்பப்பட்டியலில் சேமிக்கப்பட்டது",
      toast_removed_wishlist: "விருப்பப்பட்டியலில் இருந்து நீக்கப்பட்டது",
      toast_checkout_done: "ஆர்டர் முடிந்தது! (டெமோ)",
    },
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function uid(prefix = "id") {
    return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`;
  }

  function seedOnce() {
    let users = readJSON(KEYS.USERS, null);
    let products = readJSON(KEYS.PRODUCTS, null);
    let posts = readJSON(KEYS.POSTS, null);

    // Invalidate localStorage if it contains old users or doesn't have the updated images
    if (users && (!JSON.stringify(users).includes("James Okafor") || !JSON.stringify(users).includes("photo-1584917865442-de89df76afd3"))) {
      users = null;
      localStorage.removeItem(KEYS.USERS);
    }

    // Invalidate localStorage if images are not unsplash.com (force refresh)
    if (products && !JSON.stringify(products).includes("unsplash.com")) {
      products = null;
      localStorage.removeItem("artique-products");
    }

    // Explicitly check if the Handwoven Basket (id: 1) has the correct local image path
    if (products) {
      const p1 = products.find(p => Number(p.id) === 1);
      if (!p1 || p1.image !== "images/handwoven-basket.jpg") {
        products = null;
        localStorage.removeItem(KEYS.PRODUCTS);
      }
    }
    if (posts && JSON.stringify(posts).includes("picsum.photos")) {
      posts = null;
    }

    if (!Array.isArray(users)) writeJSON(KEYS.USERS, DEMO.users);
    if (!Array.isArray(products)) writeJSON(KEYS.PRODUCTS, DEMO.products);
    if (!Array.isArray(posts)) writeJSON(KEYS.POSTS, DEMO.posts);
    if (!readJSON(KEYS.CART, null)) writeJSON(KEYS.CART, []);
    if (!readJSON(KEYS.WISHLIST, null)) writeJSON(KEYS.WISHLIST, []);
    if (!readJSON(KEYS.ORDERS, null)) writeJSON(KEYS.ORDERS, []);
    if (!readJSON(KEYS.BOOKINGS, null)) writeJSON(KEYS.BOOKINGS, []);
    if (!readJSON(KEYS.NOTIFS, null)) writeJSON(KEYS.NOTIFS, []);
    if (!localStorage.getItem(KEYS.LANG)) localStorage.setItem(KEYS.LANG, "en");
  }

  function getLang() {
    return localStorage.getItem(KEYS.LANG) || "en";
  }

  function setLang(lang) {
    const supported = Object.keys(I18N);
    localStorage.setItem(KEYS.LANG, supported.includes(lang) ? lang : "en");
    document.documentElement.setAttribute("lang", lang);
  }

  function t(key) {
    const lang = getLang();
    return I18N[lang]?.[key] || I18N.en[key] || key;
  }

  function getSession() {
    return readJSON(KEYS.SESSION, null);
  }

  function setSession(session) {
    if (!session) localStorage.removeItem(KEYS.SESSION);
    else writeJSON(KEYS.SESSION, session);
    window.dispatchEvent(new CustomEvent("artique:session-changed"));
  }

  function getCurrentUser() {
    const session = getSession();
    if (!session?.userId) return null;
    const users = readJSON(KEYS.USERS, []);
    return users.find((u) => u.id === session.userId) || null;
  }

  function login(email, password) {
    const users = readJSON(KEYS.USERS, []);
    const u = users.find((x) => x.email.toLowerCase() === String(email).toLowerCase().trim() && x.password === String(password));
    if (!u) return { ok: false, message: "Invalid credentials" };
    setSession({ userId: u.id, role: u.role, ts: Date.now() });
    return { ok: true, user: u };
  }

  function register({ role, name, email, password, location }) {
    const users = readJSON(KEYS.USERS, []);
    const exists = users.some((u) => u.email.toLowerCase() === String(email).toLowerCase().trim());
    if (exists) return { ok: false, message: "Email already registered" };
    const user = { id: uid(role === "artisan" ? "a" : "u"), role, name, email, password, location: location || "" };
    users.push(user);
    writeJSON(KEYS.USERS, users);
    setSession({ userId: user.id, role: user.role, ts: Date.now() });
    return { ok: true, user };
  }

  function signOut() {
    setSession(null);
    // Clear user-specific data on logout
    localStorage.removeItem('artique-orders');
    localStorage.removeItem('artique-cart');
    localStorage.removeItem('artique-wishlist');
    localStorage.removeItem('artique-bookings');
    localStorage.removeItem('artique_user');
    localStorage.removeItem('artique_name');
  }

  function getProducts() {
    return readJSON(KEYS.PRODUCTS, []);
  }

  function getProductById(id) {
    return getProducts().find((p) => Number(p.id) === Number(id)) || null;
  }

  function upsertProduct(product) {
    const all = getProducts();
    const idx = all.findIndex((p) => Number(p.id) === Number(product.id));
    if (idx >= 0) all[idx] = product;
    else all.push(product);
    writeJSON(KEYS.PRODUCTS, all);
    window.dispatchEvent(new CustomEvent("artique:products-changed"));
  }

  function removeProduct(id) {
    const next = getProducts().filter((p) => Number(p.id) !== Number(id));
    writeJSON(KEYS.PRODUCTS, next);
    window.dispatchEvent(new CustomEvent("artique:products-changed"));
  }

  function getWishlist() {
    return readJSON(KEYS.WISHLIST, []);
  }

  function toggleWishlist(productId) {
    const list = new Set(getWishlist().map(Number));
    const pid = Number(productId);
    const had = list.has(pid);
    if (had) list.delete(pid);
    else list.add(pid);
    writeJSON(KEYS.WISHLIST, Array.from(list));
    window.dispatchEvent(new CustomEvent("artique:wishlist-changed"));
    return !had;
  }

  function getCart() {
    return readJSON(KEYS.CART, []);
  }

  function cartCount() {
    return getCart().reduce((sum, i) => sum + Number(i.qty || 0), 0);
  }

  function addToCart(productId, qty = 1) {
    const cart = getCart();
    const pid = Number(productId);
    const q = Math.max(1, Number(qty || 1));
    const idx = cart.findIndex((x) => Number(x.productId) === pid);
    if (idx >= 0) cart[idx].qty += q;
    else cart.push({ productId: pid, qty: q });
    writeJSON(KEYS.CART, cart);
    window.dispatchEvent(new CustomEvent("artique:cart-changed"));
  }

  function setCartQty(productId, qty) {
    const pid = Number(productId);
    const q = Number(qty || 0);
    const cart = getCart().map((x) => (Number(x.productId) === pid ? { ...x, qty: q } : x)).filter((x) => x.qty > 0);
    writeJSON(KEYS.CART, cart);
    window.dispatchEvent(new CustomEvent("artique:cart-changed"));
  }

  function clearCart() {
    writeJSON(KEYS.CART, []);
    window.dispatchEvent(new CustomEvent("artique:cart-changed"));
  }

  function cartTotals() {
    const cart = getCart();
    const products = getProducts();
    const lines = cart
      .map((c) => {
        const p = products.find((x) => Number(x.id) === Number(c.productId));
        if (!p) return null;
        return { product: p, qty: c.qty, subtotal: Number(p.price) * Number(c.qty) };
      })
      .filter(Boolean);
    const subtotal = lines.reduce((s, l) => s + l.subtotal, 0);
    const shipping = subtotal > 120 ? 0 : subtotal > 0 ? 9 : 0;
    const tax = subtotal * 0.05;
    const total = subtotal + shipping + tax;
    return { lines, subtotal, shipping, tax, total };
  }

  function placeOrder({ payment = "cod", note = "" } = {}) {
    const user = getCurrentUser();
    const { lines, subtotal, shipping, tax, total } = cartTotals();
    if (!lines.length) return { ok: false, message: "Cart is empty" };
    const order = {
      id: uid("ord"),
      userId: user?.id || "guest",
      createdAt: new Date().toISOString(),
      status: "Processing",
      payment,
      note,
      items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, price: l.product.price, qty: l.qty })),
      totals: { subtotal, shipping, tax, total },
      tracking: { steps: ["Order placed", "Processing", "Shipped", "Out for delivery", "Delivered"], current: 1 },
    };
    const orders = readJSON(KEYS.ORDERS, []);
    orders.unshift(order);
    writeJSON(KEYS.ORDERS, orders);
    clearCart();
    return { ok: true, order };
  }

  function getOrders() {
    const user = getCurrentUser();
    const all = readJSON(KEYS.ORDERS, []);
    if (!user) return all.filter((o) => o.userId === "guest");
    if (user.role === "admin") return all;
    return all.filter((o) => o.userId === user.id);
  }

  function addNotification({ title, body, type = "info" }) {
    const notifs = readJSON(KEYS.NOTIFS, []);
    notifs.unshift({ id: uid("n"), title, body, type, ts: Date.now(), read: false });
    writeJSON(KEYS.NOTIFS, notifs.slice(0, 25));
    window.dispatchEvent(new CustomEvent("artique:notifs-changed"));
  }

  function getNotifications() {
    return readJSON(KEYS.NOTIFS, []);
  }

  function markAllNotificationsRead() {
    const notifs = readJSON(KEYS.NOTIFS, []).map((n) => ({ ...n, read: true }));
    writeJSON(KEYS.NOTIFS, notifs);
    window.dispatchEvent(new CustomEvent("artique:notifs-changed"));
  }

  function getPosts() {
    return readJSON(KEYS.POSTS, []);
  }

  seedOnce();
  setLang(getLang());

  window.Artique = window.Artique || {};
  Object.assign(window.Artique, {
    KEYS,
    CATEGORIES,
    FALLBACK_IMG,
    t,
    getLang,
    setLang,
    getSession,
    setSession,
    getCurrentUser,
    login,
    register,
    signOut,
    getProducts,
    getProductById,
    upsertProduct,
    removeProduct,
    getWishlist,
    toggleWishlist,
    getCart,
    cartCount,
    addToCart,
    setCartQty,
    clearCart,
    cartTotals,
    placeOrder,
    getOrders,
    addNotification,
    getNotifications,
    markAllNotificationsRead,
    getPosts,
  });
})();

