const PRODUCTS = [
  {
    id: "rc-kitten",
    title: "Royal Canin Kitten",
    brand: "Royal Canin",
    desc: "Ushqim i plotë për kotele në rritje.",
    price: 2800,
    tags: ["mace", "ushqim"],
    badge: "Best seller",
    img: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=700&q=80",
  },
  {
    id: "wellfed-dog",
    title: "WELLFED Adult Dog",
    brand: "WELLFED",
    desc: "Formula e balancuar për qen aktivë.",
    price: 3200,
    tags: ["qen", "ushqim"],
    badge: "I ri",
    img: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=700&q=80",
  },
  {
    id: "trixie-cool",
    title: "Trixie dyshek ftohës",
    brand: "Trixie",
    desc: "Superhero i verës për miqtë me putra.",
    price: 1900,
    tags: ["mace", "qen", "aksesor"],
    badge: "Verë",
    img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=700&q=80",
  },
  {
    id: "churu",
    title: "Ciao Churu Mix",
    brand: "Ciao Churu",
    desc: "Snack kremoz — 20 tuba shije të përziera.",
    price: 1200,
    tags: ["mace", "ushqim"],
    badge: "Favorit",
    img: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=700&q=80",
  },
  {
    id: "cat-tree",
    title: "Tirare luksoze për mace",
    brand: "Pet Shop",
    desc: "Kullë me disa nivele, gërvishtje dhe fole.",
    price: 8900,
    tags: ["mace", "aksesor"],
    badge: "Premium",
    img: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=700&q=80",
  },
  {
    id: "bubble-bag",
    title: "Çantë transportuese Bubble",
    brand: "Trixie",
    desc: "Transport transparent dhe i rehatshëm.",
    price: 4500,
    tags: ["mace", "qen", "aksesor"],
    badge: "Trend",
    img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=700&q=80",
  },
  {
    id: "bird-seed",
    title: "Përzierje farash për zogj",
    brand: "Pet Shop",
    desc: "Ushqim ditor për zogjtë e kafazit.",
    price: 650,
    tags: ["zog", "ushqim"],
    badge: null,
    img: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=700&q=80",
  },
  {
    id: "fish-flakes",
    title: "Flake për peshq ornamentalë",
    brand: "Pet Shop",
    desc: "Ushqim i lehtë për akuariume të vogla.",
    price: 480,
    tags: ["peshk", "ushqim"],
    badge: null,
    img: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=700&q=80",
  },
  {
    id: "dog-tag",
    title: "Plakë identifikimi personalizuar",
    brand: "Pet Shop",
    desc: "Engravim me emrin e kafshës suaj.",
    price: 900,
    tags: ["qen", "mace", "aksesor"],
    badge: "Dhuratë",
    img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=700&q=80",
  },
];

const IG_POSTS = [
  { img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80", likes: "2.1k" },
  { img: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&q=80", likes: "3.4k" },
  { img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80", likes: "1.8k" },
  { img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80", likes: "980" },
  { img: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&q=80", likes: "1.2k" },
  { img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80", likes: "2.7k" },
  { img: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&q=80", likes: "4.0k" },
  { img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&q=80", likes: "5.1k" },
  { img: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&q=80", likes: "1.5k" },
];

const SHIPPING = 300;
const formatLeke = (n) =>
  new Intl.NumberFormat("sq-AL").format(n) + " lekë";

const state = {
  cart: JSON.parse(localStorage.getItem("pso-cart") || "[]"),
  filter: "all",
  query: "",
};

const els = {
  grid: document.getElementById("productGrid"),
  igGrid: document.getElementById("igGrid"),
  cartCount: document.getElementById("cartCount"),
  cartItems: document.getElementById("cartItems"),
  cartTotal: document.getElementById("cartTotal"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartOverlay: document.getElementById("cartOverlay"),
  toast: document.getElementById("toast"),
  searchBar: document.getElementById("searchBar"),
  searchInput: document.getElementById("searchInput"),
  header: document.getElementById("header"),
  nav: document.querySelector(".nav"),
};

function saveCart() {
  localStorage.setItem("pso-cart", JSON.stringify(state.cart));
}

function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("is-show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => els.toast.classList.remove("is-show"), 2200);
}

function filteredProducts() {
  return PRODUCTS.filter((p) => {
    const byFilter =
      state.filter === "all" || p.tags.includes(state.filter);
    const q = state.query.trim().toLowerCase();
    const byQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return byFilter && byQuery;
  });
}

function renderProducts() {
  const list = filteredProducts();
  if (!list.length) {
    els.grid.innerHTML =
      '<p class="cart-empty">Nuk u gjet asnjë produkt. Provo një filtër tjetër.</p>';
    return;
  }

  els.grid.innerHTML = list
    .map(
      (p) => `
    <article class="product reveal is-in" data-id="${p.id}">
      <div class="product-media">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
      </div>
      <div class="product-body">
        <span class="product-brand">${p.brand}</span>
        <h3 class="product-title">${p.title}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-row">
          <span class="product-price">${formatLeke(p.price)}</span>
          <button class="product-add" type="button" data-add="${p.id}">Shto në shportë</button>
        </div>
      </div>
    </article>`
    )
    .join("");
}

function renderIg() {
  els.igGrid.innerHTML = IG_POSTS.map(
    (p) => `
    <a class="ig-post" href="https://www.instagram.com/pet.shop.online_/" target="_blank" rel="noopener" data-likes="♥ ${p.likes}">
      <img src="${p.img}" alt="Postim Instagram" loading="lazy" />
    </a>`
  ).join("");
}

function cartQty() {
  return state.cart.reduce((s, i) => s + i.qty, 0);
}

function cartSubtotal() {
  return state.cart.reduce((s, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
}

function renderCart() {
  els.cartCount.textContent = String(cartQty());

  if (!state.cart.length) {
    els.cartItems.innerHTML =
      '<p class="cart-empty">Shporta është bosh. Shto produkte për pitch!</p>';
    els.cartTotal.textContent = formatLeke(0);
    return;
  }

  els.cartItems.innerHTML = state.cart
    .map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (!p) return "";
      return `
      <div class="cart-line">
        <img src="${p.img}" alt="" />
        <div>
          <h4>${p.title}</h4>
          <p>${item.qty} × ${formatLeke(p.price)}</p>
        </div>
        <button class="cart-line-remove" type="button" data-remove="${p.id}">Hiq</button>
      </div>`;
    })
    .join("");

  const total = cartSubtotal() + SHIPPING;
  els.cartTotal.textContent = formatLeke(total);
}

function addToCart(id) {
  const existing = state.cart.find((i) => i.id === id);
  if (existing) existing.qty += 1;
  else state.cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
  toast("U shtua në shportë ✓");
  els.cartCount.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(1)" }],
    { duration: 320 }
  );
}

function removeFromCart(id) {
  state.cart = state.cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
}

function openCart() {
  els.cartDrawer.classList.add("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  els.cartOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCart() {
  els.cartDrawer.classList.remove("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.cartOverlay.hidden = true;
  document.body.style.overflow = "";
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("is-active", c.dataset.filter === filter);
  });
  renderProducts();
  document.getElementById("produkte").scrollIntoView({ behavior: "smooth", block: "start" });
}

function observeReveals() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

function bind() {
  document.getElementById("cartOpen").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", closeCart);
  els.cartOverlay.addEventListener("click", closeCart);

  document.getElementById("searchToggle").addEventListener("click", () => {
    const open = els.searchBar.hasAttribute("hidden");
    if (open) {
      els.searchBar.removeAttribute("hidden");
      els.searchInput.focus();
    } else {
      els.searchBar.setAttribute("hidden", "");
      state.query = "";
      els.searchInput.value = "";
      renderProducts();
    }
  });

  els.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderProducts();
  });

  document.getElementById("navToggle").addEventListener("click", () => {
    els.nav.classList.toggle("is-open");
  });

  els.nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => els.nav.classList.remove("is-open"))
  );

  document.getElementById("filterChips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (btn) setFilter(btn.dataset.filter);
  });

  document.querySelector(".cat-grid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-filter]");
    if (card) setFilter(card.dataset.filter);
  });

  els.grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (btn) addToCart(btn.dataset.add);
  });

  els.cartItems.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (btn) removeFromCart(btn.dataset.remove);
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!state.cart.length) {
      toast("Shporta është bosh");
      return;
    }
    toast("Faleminderit! (demo pitch)");
    state.cart = [];
    saveCart();
    renderCart();
    closeCart();
  });

  window.addEventListener("scroll", () => {
    els.header.classList.toggle("is-scrolled", window.scrollY > 12);
  });

  // Subtle parallax on IG window
  const ig = document.getElementById("igWindow");
  window.addEventListener(
    "pointermove",
    (e) => {
      if (window.innerWidth < 980) return;
      const rect = ig.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      ig.style.transform = `perspective(1200px) rotateY(${dx * -4}deg) rotateX(${dy * 3}deg)`;
    },
    { passive: true }
  );
}

renderProducts();
renderIg();
renderCart();
bind();
observeReveals();
