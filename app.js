// منطق السلة المشترك بين الصفحتين
(function () {
  var S = window.STORE;
  var KEY = "cart-v1";

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      var data = raw ? JSON.parse(raw) : {};
      return data && typeof data === "object" ? data : {};
    } catch (e) { return {}; }
  }
  function save(cart) {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  }
  var memory = load();

  var Cart = {
    all: function () { return memory; },
    add: function (id) { memory[id] = (memory[id] || 0) + 1; save(memory); Cart.badge(); },
    set: function (id, qty) {
      if (qty <= 0) delete memory[id]; else memory[id] = Math.min(qty, 99);
      save(memory); Cart.badge();
    },
    clear: function () { memory = {}; save(memory); Cart.badge(); },
    count: function () {
      return Object.keys(memory).reduce(function (n, id) { return n + memory[id]; }, 0);
    },
    lines: function () {
      return S.products.filter(function (p) { return memory[p.id]; }).map(function (p) {
        return { id: p.id, name: p.name, price: p.price, qty: memory[p.id], lineTotal: p.price * memory[p.id] };
      });
    },
    subtotal: function () {
      return Cart.lines().reduce(function (s, l) { return s + l.lineTotal; }, 0);
    },
    badge: function () {
      var el = document.getElementById("cart-count");
      if (!el) return;
      var n = Cart.count();
      el.textContent = n;
      el.hidden = n === 0;
    }
  };

  window.Cart = Cart;
  window.money = function (n) {
    return n.toLocaleString("en-US") + " " + S.currency;
  };
  window.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  document.addEventListener("DOMContentLoaded", function () {
    var brand = document.getElementById("brand");
    if (brand) brand.textContent = S.name;
    Cart.badge();
  });
})();
