const PRODUCTS = [
  {
    id: "halo-emerald",
    title: "Emerald Halo Ring",
    brand: "HER Diamond",
    desc: "Princess-cut emerald во halo setting — 18K white gold.",
    price: 89000,
    tags: ["prsten", "komplet", "ekskluzivno"],
    badge: "Signature",
    img: "assets/product-emerald-set.jpg",
  },
  {
    id: "swirl-set",
    title: "Swirl Multi-Stone Set",
    brand: "HER Diamond",
    desc: "Prsten, ogrlica и earring — topaz, amethyst, citrine.",
    price: 125000,
    tags: ["komplet", "ekskluzivno"],
    badge: "Limited",
    img: "assets/product-swirl-set.jpg",
  },
  {
    id: "sapphire-necklace",
    title: "Royal Sapphire Necklace",
    brand: "HER Diamond",
    desc: "Oval sapphire pendant со pavé V-chain — platinum.",
    price: 156000,
    tags: ["ogrlitsa", "safir"],
    badge: "New",
    img: "assets/product-sapphire-necklace.jpg",
  },
  {
    id: "diamond-parure",
    title: "Diamond Parure Set",
    brand: "HER Diamond",
    desc: "Emerald-cut necklace, earrings и prsteni — full pavé.",
    price: 245000,
    tags: ["komplet", "dijamant"],
    badge: "Bridal",
    img: "assets/product-diamond-set.jpg",
  },
  {
    id: "sapphire-cocktail",
    title: "Sapphire Cocktail Rings",
    brand: "HER Diamond",
    desc: "Emerald & oval sapphire duo — statement pieces.",
    price: 98000,
    tags: ["prsten", "safir"],
    badge: "Trend",
    img: "assets/product-sapphire-rings.jpg",
  },
  {
    id: "grapes-trio",
    title: "Three-Stone Diamond Trio",
    brand: "HER Diamond",
    desc: "Oval center со pear side stones — editorial collection.",
    price: 178000,
    tags: ["prsten", "dijamant", "ekskluzivno"],
    badge: "Editorial",
    img: "assets/product-grapes-rings.jpg",
  },
  {
    id: "marquise-solitaire",
    title: "Marquise Solitaire",
    brand: "HER Diamond",
    desc: "Marquise-cut diamond на river stone aesthetic — solitaire.",
    price: 112000,
    tags: ["prsten", "dijamant"],
    badge: "Classic",
    img: "assets/product-rings-stones.jpg",
  },
  {
    id: "halo-emerald-pendant",
    title: "Emerald Y-Drop Pendant",
    brand: "HER Diamond",
    desc: "Matching pendant од emerald set — delicate chain.",
    price: 67000,
    tags: ["ogrlitsa", "komplet"],
    badge: null,
    img: "assets/product-emerald-set.jpg",
  },
  {
    id: "pave-band",
    title: "Pavé Diamond Band",
    brand: "HER Diamond",
    desc: "Full pavé band — stackable, 14K white gold.",
    price: 42000,
    tags: ["prsten", "dijamant"],
    badge: null,
    img: "assets/product-diamond-set.jpg",
  },
];

const IG_POSTS = [
  { img: "assets/product-rings-stones.jpg", likes: "1.2k" },
  { img: "assets/product-emerald-set.jpg", likes: "2.4k" },
  { img: "assets/product-swirl-set.jpg", likes: "1.8k" },
  { img: "assets/product-sapphire-necklace.jpg", likes: "3.1k" },
  { img: "assets/product-diamond-set.jpg", likes: "4.2k" },
  { img: "assets/product-sapphire-rings.jpg", likes: "1.5k" },
  { img: "assets/product-grapes-rings.jpg", likes: "2.9k" },
  { img: "assets/product-emerald-set.jpg", likes: "1.1k" },
  { img: "assets/product-diamond-set.jpg", likes: "3.6k" },
];

const SHIPPING = 0;
const formatMKD = (n) =>
  new Intl.NumberFormat("mk-MK").format(n) + " ден.";

const state = {
  cart: JSON.parse(localStorage.getItem("herdiamond-cart") || "[]"),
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
  localStorage.setItem("herdiamond-cart", JSON.stringify(state.cart));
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
      '<p class="cart-empty">Нема производи. Пробајте друг филтер.</p>';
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
          <span class="product-price">${formatMKD(p.price)}</span>
          <button class="product-add" type="button" data-add="${p.id}">Додај</button>
        </div>
      </div>
    </article>`
    )
    .join("");
}

function renderIg() {
  els.igGrid.innerHTML = IG_POSTS.map(
    (p) => `
    <a class="ig-post" href="https://www.instagram.com/herdiamond.mk/" target="_blank" rel="noopener" data-likes="♥ ${p.likes}">
      <img src="${p.img}" alt="Instagram post" loading="lazy" />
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
      '<p class="cart-empty">Кошничката е празна. Додајте парчиња за pitch!</p>';
    els.cartTotal.textContent = formatMKD(0);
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
          <p>${item.qty} × ${formatMKD(p.price)}</p>
        </div>
        <button class="cart-line-remove" type="button" data-remove="${p.id}">Отстрани</button>
      </div>`;
    })
    .join("");

  const total = cartSubtotal() + SHIPPING;
  els.cartTotal.textContent = formatMKD(total);
}

function addToCart(id) {
  const existing = state.cart.find((i) => i.id === id);
  if (existing) existing.qty += 1;
  else state.cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
  toast("Додадено во кошничка ✓");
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

function initHeroVideo() {
  const video = document.querySelector(".hero-video");
  if (!video) return;
  video.play().catch(() => {
    document.addEventListener(
      "click",
      () => video.play(),
      { once: true }
    );
  });
}

function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;

  document.body.classList.add("is-loading");
  const minTime = 2000;
  const started = Date.now();

  function finish() {
    const wait = Math.max(0, minTime - (Date.now() - started));
    setTimeout(() => {
      loader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      setTimeout(() => loader.remove(), 700);
    }, wait);
  }

  if (document.readyState === "complete") finish();
  else window.addEventListener("load", finish, { once: true });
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
      toast("Кошничката е празна");
      return;
    }
    toast("Ви благодариме! (demo pitch)");
    state.cart = [];
    saveCart();
    renderCart();
    closeCart();
  });

  window.addEventListener("scroll", () => {
    els.header.classList.toggle("is-scrolled", window.scrollY > 12);
    els.header.classList.toggle("is-over-hero", window.scrollY < window.innerHeight * 0.85);
  });
  els.header.classList.add("is-over-hero");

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
initLoader();
initHeroVideo();
