/* ---------- Product data ---------- */
var categories = [
  { name: "Fashion", icon: "👗" },
  { name: "Electronics", icon: "🎧" },
  { name: "Home & Kitchen", icon: "🍳" },
  { name: "Beauty", icon: "💄" },
  { name: "Sports", icon: "⚽" },
  { name: "Grocery", icon: "🛒" }
];

var products = [
  { id: 1, name: "Cotton Summer Dress", cat: "Fashion", price: 2499, old: 3299, icon: "👗", tag: "new", rating: 4 },
  { id: 2, name: "Wireless Headphones", cat: "Electronics", price: 4999, old: 6499, icon: "🎧", tag: "best", rating: 5 },
  { id: 3, name: "Non-Stick Frying Pan", cat: "Home & Kitchen", price: 1899, old: 2399, icon: "🍳", tag: "offer", rating: 4 },
  { id: 4, name: "Matte Lipstick Set", cat: "Beauty", price: 1299, old: 1799, icon: "💄", tag: "best", rating: 5 },
  { id: 5, name: "Football (Size 5)", cat: "Sports", price: 1599, old: 1999, icon: "⚽", tag: "new", rating: 4 },
  { id: 6, name: "Organic Green Tea", cat: "Grocery", price: 699, old: 899, icon: "🍵", tag: "offer", rating: 5 },
  { id: 7, name: "Smart Watch", cat: "Electronics", price: 7999, old: 10999, icon: "⌚", tag: "offer", rating: 4 },
  { id: 8, name: "Leather Handbag", cat: "Fashion", price: 3499, old: 4499, icon: "👜", tag: "best", rating: 5 },
  { id: 9, name: "Ceramic Dinner Set", cat: "Home & Kitchen", price: 5499, old: 6999, icon: "🍽️", tag: "new", rating: 4 },
  { id: 10, name: "Face Care Kit", cat: "Beauty", price: 2199, old: 2799, icon: "🧴", tag: "new", rating: 5 },
  { id: 11, name: "Running Shoes", cat: "Sports", price: 4299, old: 5599, icon: "👟", tag: "offer", rating: 4 },
  { id: 12, name: "Fresh Fruit Basket", cat: "Grocery", price: 1499, old: 1899, icon: "🍎", tag: "best", rating: 5 }
];

/* ---------- Storage helpers (safe) ---------- */
var memory = {};
function load(key, fallback) {
  try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return memory[key] !== undefined ? memory[key] : fallback; }
}
function save(key, value) {
  memory[key] = value;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}
function money(n) { return "Rs. " + n.toLocaleString("en-US"); }
function param(name) { return new URLSearchParams(window.location.search).get(name) || ""; }

/* ---------- Header and footer ---------- */
var logoSvg = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#1f8a4c"/><path d="M12 30c0-10 8-16 24-16 0 14-7 22-18 22-4 0-6-2-6-6z" fill="#e6f6ec"/><path d="M14 34c6-8 12-12 19-15" stroke="#1f8a4c" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="19" cy="40" r="3" fill="#ffb703"/><circle cx="33" cy="40" r="3" fill="#ffb703"/></svg>';

function cartCount() {
  return load("gn_cart", []).reduce(function (s, i) { return s + i.qty; }, 0);
}

function buildLayout(active) {
  var user = load("gn_current", null);
  var links = [["index.html", "Home"], ["shop.html", "Shop"], ["index.html#offers", "Offers"], ["orders.html", "Orders"], ["about.html", "About Us"], ["contact.html", "Contact Us"]];
  var nav = links.map(function (l) {
    return '<a href="' + l[0] + '"' + (l[1] === active ? ' class="on"' : '') + '>' + l[1] + '</a>';
  }).join("");
  nav += '<a href="login.html"' + (active === "Login" ? ' class="on"' : '') + '>' + (user ? "Hi, " + user.name.split(" ")[0] : "Login") + '</a>';
  nav += '<a class="cartlink" href="cart.html">Cart<span class="badge" id="cartBadge">' + cartCount() + '</span></a>';

  document.getElementById("site-header").innerHTML =
    '<div class="topbar">Free delivery on orders above Rs. 3,000 | Use code GREEN10 for 10% off</div>' +
    '<header><div class="wrap"><a class="logo" href="index.html">' + logoSvg + 'Green<span>Nest</span></a><nav>' + nav + '</nav></div></header>';

  document.getElementById("site-footer").innerHTML =
    '<footer><div class="wrap"><div class="cols">' +
    '<div><h4>GreenNest</h4><p>Quality products for every home, delivered fresh to your door.</p></div>' +
    '<div><h4>Shop</h4><a href="shop.html?cat=Fashion">Fashion</a><a href="shop.html?cat=Electronics">Electronics</a><a href="shop.html?cat=Grocery">Grocery</a></div>' +
    '<div><h4>Company</h4><a href="about.html">About Us</a><a href="contact.html">Contact Us</a><a href="orders.html">My Orders</a></div>' +
    '<div><h4>Contact</h4><p>Larkana, Sindh, Pakistan<br>0300-1234567<br>hello@greennest.com</p></div>' +
    '</div><div class="copy">© 2026 GreenNest. All rights reserved.</div></div></footer><div class="toast" id="toast"></div>';
}

function toast(msg) {
  var t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  setTimeout(function () { t.classList.remove("show"); }, 1800);
}

/* ---------- Product cards and cart ---------- */
function stars(n) { return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }

function card(p) {
  var tagText = p.tag === "new" ? "New" : p.tag === "best" ? "Best Seller" : Math.round((1 - p.price / p.old) * 100) + "% OFF";
  return '<div class="pcard"><span class="tag ' + p.tag + '">' + tagText + '</span><div class="pimg">' + p.icon + '</div>' +
    '<div class="pinfo"><small>' + p.cat + '</small><h3>' + p.name + '</h3><div class="stars">' + stars(p.rating) + '</div>' +
    '<div class="price">' + money(p.price) + '<del>' + money(p.old) + '</del></div>' +
    '<button class="btn small" onclick="addToCart(' + p.id + ')">Add to Cart</button></div></div>';
}

function showProducts(id, list) {
  document.getElementById(id).innerHTML = list.map(card).join("");
}

function addToCart(id) {
  var cart = load("gn_cart", []);
  var found = cart.filter(function (i) { return i.id === id; })[0];
  if (found) found.qty++; else cart.push({ id: id, qty: 1 });
  save("gn_cart", cart);
  document.getElementById("cartBadge").textContent = cartCount();
  toast("Added to cart");
}

function byId(id) { return products.filter(function (p) { return p.id === id; })[0]; }

/* ---------- Pages ---------- */
function initHome() {
  buildLayout("Home");
  document.getElementById("catList").innerHTML = categories.map(function (c) {
    return '<a class="cat" href="shop.html?cat=' + encodeURIComponent(c.name) + '"><div>' + c.icon + '</div>' + c.name + '</a>';
  }).join("");
  showProducts("newList", products.filter(function (p) { return p.tag === "new"; }));
  showProducts("bestList", products.filter(function (p) { return p.tag === "best"; }));
  showProducts("offerList", products.filter(function (p) { return p.tag === "offer"; }));
}

function initShop() {
  buildLayout("Shop");
  var sel = document.getElementById("fCat"), q = document.getElementById("fSearch"), sort = document.getElementById("fSort");
  categories.forEach(function (c) { var o = document.createElement("option"); o.textContent = c.name; sel.appendChild(o); });
  sel.value = param("cat");
  function render() {
    var list = products.filter(function (p) {
      return (!sel.value || p.cat === sel.value) && p.name.toLowerCase().indexOf(q.value.toLowerCase()) > -1;
    });
    if (sort.value === "low") list.sort(function (a, b) { return a.price - b.price; });
    if (sort.value === "high") list.sort(function (a, b) { return b.price - a.price; });
    document.getElementById("count").textContent = list.length + " products found";
    if (list.length) showProducts("shopList", list);
    else document.getElementById("shopList").innerHTML = '<p class="empty">No products found. Try another search.</p>';
  }
  [sel, sort].forEach(function (f) { f.addEventListener("change", render); });
  q.addEventListener("input", render);
  render();
}

function changeQty(id, d) {
  var cart = load("gn_cart", []);
  cart.forEach(function (i) { if (i.id === id) i.qty += d; });
  save("gn_cart", cart.filter(function (i) { return i.qty > 0; }));
  initCart();
}
function removeItem(id) {
  save("gn_cart", load("gn_cart", []).filter(function (i) { return i.id !== id; }));
  initCart();
}

function initCart() {
  buildLayout("Cart");
  var cart = load("gn_cart", []), box = document.getElementById("cartBox");
  if (!cart.length) {
    box.innerHTML = '<div class="empty"><div>🛒</div><h3>Your cart is empty</h3><p style="margin:8px 0 16px">Add some products to get started.</p><a class="btn" href="shop.html">Shop Now</a></div>';
    return;
  }
  var sub = 0;
  var rows = cart.map(function (i) {
    var p = byId(i.id); sub += p.price * i.qty;
    return '<div class="row"><div class="em">' + p.icon + '</div><div class="grow"><b>' + p.name + '</b><br><small>' + money(p.price) + ' each</small></div>' +
      '<div class="qty"><button onclick="changeQty(' + p.id + ',-1)">−</button><b>' + i.qty + '</b><button onclick="changeQty(' + p.id + ',1)">+</button></div>' +
      '<b>' + money(p.price * i.qty) + '</b><button class="rm" onclick="removeItem(' + p.id + ')">Remove</button></div>';
  }).join("");
  var ship = sub >= 3000 ? 0 : 200;
  box.innerHTML = rows + '<div class="summary"><p><span>Subtotal</span><span>' + money(sub) + '</span></p><p><span>Delivery</span><span>' + (ship ? money(ship) : "Free") + '</span></p>' +
    '<p class="total"><span>Total</span><span>' + money(sub + ship) + '</span></p><button class="btn" style="width:100%;margin-top:10px" onclick="placeOrder(' + (sub + ship) + ')">Place Order</button></div>';
}

function placeOrder(total) {
  var user = load("gn_current", null);
  if (!user) { alert("Please log in to place your order."); window.location.href = "login.html"; return; }
  var cart = load("gn_cart", []), orders = load("gn_orders", []);
  orders.unshift({
    no: "GN" + Date.now().toString().slice(-6),
    date: new Date().toDateString(),
    items: cart.map(function (i) { return byId(i.id).name + " × " + i.qty; }),
    total: total
  });
  save("gn_orders", orders); save("gn_cart", []);
  window.location.href = "orders.html";
}

function initOrders() {
  buildLayout("Orders");
  var orders = load("gn_orders", []), box = document.getElementById("orderBox");
  if (!orders.length) {
    box.innerHTML = '<div class="empty"><div>📦</div><h3>No orders yet</h3><p style="margin:8px 0 16px">Your placed orders will appear here.</p><a class="btn" href="shop.html">Shop Now</a></div>';
    return;
  }
  box.innerHTML = orders.map(function (o) {
    return '<div class="row"><div class="grow"><b>Order #' + o.no + '</b> <span class="status">Processing</span><br><small>' + o.date + '</small><br>' + o.items.join(", ") + '</div><b>' + money(o.total) + '</b></div>';
  }).join("");
}

function initLogin() {
  buildLayout("Login");
  var mode = "login", user = load("gn_current", null);
  var title = document.getElementById("aTitle"), nameBox = document.getElementById("nameBox"), msg = document.getElementById("aMsg"), sw = document.getElementById("aSwitch");
  function paint() {
    title.textContent = mode === "login" ? "Welcome Back" : "Create Account";
    nameBox.style.display = mode === "signup" ? "block" : "none";
    sw.textContent = mode === "login" ? "New here? Create an account" : "Already have an account? Log in";
    document.getElementById("aBtn").textContent = mode === "login" ? "Log In" : "Sign Up";
    msg.textContent = ""; msg.className = "msg";
  }
  sw.onclick = function () { mode = mode === "login" ? "signup" : "login"; paint(); };
  document.getElementById("aBtn").onclick = function () {
    var email = document.getElementById("aEmail").value.trim().toLowerCase(), pass = document.getElementById("aPass").value, name = document.getElementById("aName").value.trim();
    var users = load("gn_users", {});
    msg.className = "msg err";
    if (!email || pass.length < 6) { msg.textContent = "Enter a valid email and a password of at least 6 characters."; return; }
    if (mode === "signup") {
      if (!name) { msg.textContent = "Please enter your full name."; return; }
      if (users[email]) { msg.textContent = "This email is already registered."; return; }
      users[email] = { name: name, pass: pass }; save("gn_users", users);
    } else if (!users[email] || users[email].pass !== pass) { msg.textContent = "Wrong email or password."; return; }
    save("gn_current", { name: users[email].name, email: email });
    window.location.href = "index.html";
  };
  if (user) {
    document.getElementById("authBox").innerHTML = '<h2>Hi, ' + user.name + '</h2><p style="text-align:center;margin-bottom:14px">You are logged in as ' + user.email + '</p><button class="btn" style="width:100%" id="logout">Log Out</button>';
    document.getElementById("logout").onclick = function () { save("gn_current", null); window.location.href = "index.html"; };
  } else paint();
}

function initStatic(active) { buildLayout(active); }
function sendContact(e) {
  e.preventDefault();
  var m = document.getElementById("cMsg");
  m.textContent = "Thank you! We have received your message and will reply soon.";
  e.target.reset();
}
