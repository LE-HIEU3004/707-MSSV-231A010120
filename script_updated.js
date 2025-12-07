// NeonSteam – logic: danh sách game, tìm kiếm, lọc, giỏ hàng, wishlist, theme toggle

const games = [
  {
    id: 1,
    title: "Elden Ring",
    genre: "RPG",
    platforms: ["PC", "Controller"],
    price: 59.99,
    discount: 40,
    rating: 9.5,
    tags: ["soulslike", "open-world", "single-player", "hardcore"],
    image: "images/eld_ring_header.jpg",
    short: "Siêu phẩm thế giới mở của FromSoftware.",
    desc: "Elden Ring là game hành động nhập vai thế giới mở với độ khó cao, cho phép bạn tự do khám phá The Lands Between, build nhân vật và chiến đấu với những con trùm khổng lồ."
  },
  {
    id: 2,
    title: "Cyberpunk 2077",
    genre: "Action",
    platforms: ["PC", "Controller"],
    price: 29.99,
    discount: 50,
    rating: 8.4,
    tags: ["open-world", "sci-fi", "story-rich"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    short: "RPG thế giới mở tương lai tại Night City.",
    desc: "Cyberpunk 2077 đưa bạn vào vai lính đánh thuê V trong thành phố Night City đầy neon, lựa chọn của bạn sẽ ảnh hưởng nhiều tuyến truyện khác nhau."
  },
  {
    id: 3,
    title: "Stardew Valley",
    genre: "Indie",
    platforms: ["PC"],
    price: 14.99,
    discount: 20,
    rating: 9.3,
    tags: ["farming", "cozy", "pixel-art", "single-player"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg",
    short: "Game nông trại chill huyền thoại.",
    desc: "Thừa hưởng trang trại cũ của ông, bạn dọn dẹp, trồng trọt, câu cá, làm quen người dân và xây dựng cuộc sống mơ ước tại Stardew Valley."
  },
  {
    id: 4,
    title: "Terraria",
    genre: "Adventure",
    platforms: ["PC"],
    price: 9.99,
    discount: 50,
    rating: 9.1,
    tags: ["sandbox", "2D", "co-op"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg",
    short: "Sandbox 2D đào bới, xây dựng, đánh boss.",
    desc: "Một thế giới 2D vô hạn với đào bới, chế tạo, xây nhà và chiến đấu với vô số kẻ địch và boss. Chơi solo hoặc co-op đều rất cuốn."
  },
  {
    id: 5,
    title: "The Witcher 3: Wild Hunt",
    genre: "RPG",
    platforms: ["PC", "Controller"],
    price: 39.99,
    discount: 60,
    rating: 9.8,
    tags: ["story-rich", "open-world", "single-player"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    short: "Huyền thoại RPG theo chân Geralt of Rivia.",
    desc: "Nhập vai thợ săn quái Geralt trong thế giới fantasy đầy nhiệm vụ, lựa chọn đạo đức khó xử và cốt truyện sâu sắc."
  },
  {
    id: 6,
    title: "Rocket League",
    genre: "Sports",
    platforms: ["PC", "Controller"],
    price: 0,
    discount: 0,
    rating: 8.7,
    tags: ["multiplayer", "co-op", "competitive"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/252950/header.jpg",
    short: "Đá bóng bằng xe hơi siêu vui.",
    desc: "Kết hợp bóng đá và xe hơi rocket, Rocket League là game multiplayer cực nhanh, dễ chơi nhưng khó master."
  },
  {
    id: 7,
    title: "Hades",
    genre: "Roguelike",
    platforms: ["PC", "Controller"],
    price: 24.99,
    discount: 30,
    rating: 9.0,
    tags: ["roguelite", "indie", "action"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg",
    short: "Roguelike chém đã tay, âm nhạc cháy.",
    desc: "Thoát khỏi Địa Ngục trong vai Zagreus, gặp gỡ các vị thần Olympus và build nhiều bộ kỹ năng độc đáo mỗi lượt chơi."
  },
  {
    id: 8,
    title: "Hollow Knight",
    genre: "Metroidvania",
    platforms: ["PC", "Controller"],
    price: 14.99,
    discount: 50,
    rating: 9.2,
    tags: ["soulslike", "indie", "2D"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    short: "Metroidvania 2D đẹp, khó vừa đủ.",
    desc: "Khám phá vương quốc côn trùng Hallownest đầy bí ẩn, chiến đấu và mở khóa các kỹ năng mới để đi sâu hơn."
  },
  {
    id: 9,
    title: "CS2 (Counter-Strike 2)",
    genre: "Shooter",
    platforms: ["PC"],
    price: 0,
    discount: 0,
    rating: 8.8,
    tags: ["competitive", "multiplayer", "esports"],
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg",
    short: "Bắn súng 5v5 huyền thoại.",
    desc: "Game bắn súng nhiều người chơi đặt bom/giải cứu con tin, yêu cầu aim tốt và phối hợp đồng đội."
  },
  {
    id: 10,
    title: "Valorant",
    genre: "Shooter",
    platforms: ["PC"],
    price: 0,
    discount: 0,
    rating: 8.5,
    tags: ["hero-shooter", "competitive"],
    image: "https://images.igdb.com/igdb/image/upload/t_720p/co4jni.jpg",
    short: "Hero shooter 5v5 kỹ năng + aim.",
    desc: "Mỗi agent có bộ kỹ năng riêng, kết hợp với aim chuẩn để outplay đối phương trong các trận đấu 5v5."
  },
  {
    id: 11,
    title: "Genshin Impact",
    genre: "RPG",
    platforms: ["PC", "Mobile", "Controller"],
    price: 0,
    discount: 0,
    rating: 8.6,
    tags: ["gacha", "open-world", "anime"],
    image: "https://cdn2.steamgriddb.com/file/sgdb-cdn/thumb/3c5a4b0b2c9513762c508d57f075444b.jpg",
    short: "RPG thế giới mở anime nhiều nhân vật.",
    desc: "Phiêu lưu cùng Paimon tại thế giới Teyvat, mở khóa nhân vật mới và xoay team theo nguyên tố."
  },
  {
    id: 12,
    title: "Minecraft",
    genre: "Sandbox",
    platforms: ["PC", "Mobile"],
    price: 26.99,
    discount: 10,
    rating: 9.4,
    tags: ["sandbox", "creative", "co-op"],
    image: "https://cdn2.steamgriddb.com/file/sgdb-cdn/thumb/2f4b6b7fdfb952f942bba4484a1c2cc9.jpg",
    short: "Xây dựng, sinh tồn trong thế giới block.",
    desc: "Đào, xây, chế tạo, khám phá hang động và đánh boss trong thế giới mở dạng khối đầy tự do sáng tạo."
  }
];

// Elements
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const searchInput = $("#searchInput");
const genreFilter = $("#genreFilter");
const sortSelect = $("#sortSelect");
const saleFilter = $("#saleFilter");
const ownedFilter = $("#ownedFilter");
const priceRange = $("#priceRange");
const priceRangeValue = $("#priceRangeValue");
const platformFilter = $("#platformFilter");
const gameGrid = $("#gameGrid");
const resultCount = $("#resultCount");

const heroImage = $("#heroImage");
const heroGameTitle = $("#heroGameTitle");
const heroGameDesc = $("#heroGameDesc");
const heroGameGenre = $("#heroGameGenre");
const heroGamePrice = $("#heroGamePrice");
const heroPlayBtn = $("#heroPlayBtn");
const heroRandomBtn = $("#heroRandomBtn");
const gameCountLabel = $("#gameCountLabel");
const avgRatingLabel = $("#avgRatingLabel");

const cartBtn = $("#cartBtn");
const cartDrawer = $("#cartDrawer");
const cartCloseBtn = $("#cartCloseBtn");
const cartItems = $("#cartItems");
const cartTotal = $("#cartTotal");
const cartCount = $("#cartCount");

const wishlistBtn = $("#wishlistBtn");
const wishlistDrawer = $("#wishlistDrawer");
const wishlistCloseBtn = $("#wishlistCloseBtn");
const wishlistItems = $("#wishlistItems");
const wishlistCount = $("#wishlistCount");

const backdrop = $("#backdrop");
const themeToggle = $("#themeToggle");

const gameModal = $("#gameModal");
const gameModalClose = $("#gameModalClose");
const modalImage = $("#modalImage");
const modalTitle = $("#modalTitle");
const modalDesc = $("#modalDesc");
const modalGenre = $("#modalGenre");
const modalRating = $("#modalRating");
const modalPrice = $("#modalPrice");
const modalWishlistBtn = $("#modalWishlistBtn");
const modalAddCartBtn = $("#modalAddCartBtn");

const checkoutBtn = $("#checkoutBtn");

// LocalStorage keys
const CART_KEY = "neonsteam_cart_v1";
const WISHLIST_KEY = "neonsteam_wishlist_v1";
const THEME_KEY = "neonsteam_theme_v1";

/* --------- Helpers ---------- */
function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function saveLS(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/* --------- Data derived ---------- */
function computeStats() {
  gameCountLabel.textContent = games.length.toString();
  const avg = games.reduce((s, g) => s + g.rating, 0) / games.length;
  avgRatingLabel.textContent = avg.toFixed(1);
}

/* --------- Filters & listing ---------- */
let currentFilterChip = "";
let ownedIdsDemo = new Set([1, 3, 5]); // demo “đã sở hữu”

function buildGenreOptions() {
  const genres = Array.from(new Set(games.map((g) => g.genre))).sort();
  genres.forEach((g) => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    genreFilter.appendChild(opt);
  });
}

function buildPlatformPills() {
  const platforms = Array.from(new Set(games.flatMap((g) => g.platforms))).sort();
  platforms.forEach((p) => {
    const btn = document.createElement("button");
    btn.className = "pill";
    btn.textContent = p;
    btn.dataset.platform = p;
    btn.addEventListener("click", () => {
      btn.classList.toggle("pill--active");
      renderGames();
    });
    platformFilter.appendChild(btn);
  });
}

function getActivePlatforms() {
  return $$(".pill.pill--active").map((p) => p.dataset.platform);
}

function applyFiltersAndSort(list) {
  const q = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  const maxPrice = parseFloat(priceRange.value);
  const activePlatforms = getActivePlatforms();

  let result = list.filter((g) => {
    const matchesText =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.genre.toLowerCase().includes(q) ||
      g.tags.some((t) => t.toLowerCase().includes(q));

    const matchesGenre = !genre || g.genre === genre;

    const effectivePrice = g.price * (1 - g.discount / 100);
    const matchesPrice = effectivePrice <= maxPrice + 0.01;

    const matchesSale = !saleFilter.checked || g.discount > 0;
    const matchesOwned = !ownedFilter.checked || ownedIdsDemo.has(g.id);

    const matchesPlatform =
      activePlatforms.length === 0 ||
      activePlatforms.some((p) => g.platforms.includes(p));

    let matchesChip = true;
    if (currentFilterChip === "free") matchesChip = g.price === 0;
    else if (currentFilterChip === "top") matchesChip = g.rating >= 9;
    else if (currentFilterChip === "new") matchesChip = g.id >= 8;
    else if (currentFilterChip === "co-op")
      matchesChip = g.tags.includes("co-op");
    else if (currentFilterChip === "open-world")
      matchesChip = g.tags.includes("open-world");
    else if (currentFilterChip === "single-player")
      matchesChip = g.tags.includes("single-player");

    return (
      matchesText &&
      matchesGenre &&
      matchesPrice &&
      matchesSale &&
      matchesOwned &&
      matchesPlatform &&
      matchesChip
    );
  });

  const sortVal = sortSelect.value;
  result.sort((a, b) => {
    if (sortVal === "price-asc") {
      return (
        a.price * (1 - a.discount / 100) -
        b.price * (1 - b.discount / 100)
      );
    }
    if (sortVal === "price-desc") {
      return (
        b.price * (1 - b.discount / 100) -
        a.price * (1 - a.discount / 100)
      );
    }
    if (sortVal === "rating-desc") return b.rating - a.rating;
    if (sortVal === "alpha")
      return a.title.localeCompare(b.title, "vi");
    // featured: ưu tiên rating và discount
    return (
      b.rating + b.discount / 10 - (a.rating + a.discount / 10)
    );
  });

  return result;
}

function renderGames() {
  const list = applyFiltersAndSort(games);
  gameGrid.innerHTML = "";
  resultCount.textContent = `${list.length} kết quả`;

  if (list.length === 0) {
    gameGrid.innerHTML =
      '<p style="color:var(--text-soft);font-size:13px;">Không tìm thấy game nào phù hợp.</p>';
    return;
  }

  list.forEach((g) => {
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-thumb">
        <img src="${g.image}" alt="${g.title}" loading="lazy"/>
        <span class="game-tagline">${g.genre}</span>
      </div>
      <div class="game-body">
        <div class="game-title">
          <span>${g.title}</span>
          <span>⭐ ${g.rating.toFixed(1)}</span>
        </div>
        <div class="game-desc">${g.short}</div>
        <div class="game-meta">
          <span>${g.platforms.join(", ")}</span>
          <span>${g.tags.slice(0, 2).join(" • ")}</span>
        </div>
      </div>
      <div class="game-footer">
        <div>
          ${renderPrice(g)}
        </div>
        <div class="card-actions">
          <button class="ghost-btn btn-wish" data-id="${g.id}">❤</button>
          <button class="primary-btn btn-cart" data-id="${g.id}">Mua</button>
        </div>
      </div>
    `;
    card.addEventListener("click", (e) => {
      // tránh click lan sang nút
      if (
        e.target.closest(".btn-wish") ||
        e.target.closest(".btn-cart")
      )
        return;
      openGameModal(g);
    });
    card.querySelector(".btn-wish").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(g.id);
    });
    card.querySelector(".btn-cart").addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(g.id, 1);
    });
    gameGrid.appendChild(card);
  });
}

function renderPrice(g) {
  if (g.price === 0) {
    return `<span class="price price--free">Miễn phí</span>`;
  }
  if (g.discount > 0) {
    const newPrice = g.price * (1 - g.discount / 100);
    return `
      <span class="price">$${newPrice.toFixed(2)}</span>
      <span class="old-price">$${g.price.toFixed(2)}</span>
    `;
  }
  return `<span class="price">$${g.price.toFixed(2)}</span>`;
}

/* --------- Hero ---------- */
function pickFeaturedGame() {
  return games.reduce((best, g) =>
    g.rating > best.rating ? g : best
  );
}
function setHero(game) {
  heroImage.src = game.image;
  heroImage.alt = game.title;
  heroGameTitle.textContent = game.title;
  heroGameDesc.textContent = game.short;
  heroGameGenre.textContent = game.genre;
  heroGamePrice.innerHTML = renderPrice(game);
  heroPlayBtn.onclick = () => {
    // scroll tới card đầu
    window.scrollTo({
      top: gameGrid.offsetTop - 80,
      behavior: "smooth",
    });
  };
}
function randomGame() {
  const idx = Math.floor(Math.random() * games.length);
  return games[idx];
}

/* --------- Cart ---------- */
function getCart() {
  return loadLS(CART_KEY, []);
}
function setCart(c) {
  saveLS(CART_KEY, c);
  renderCart();
}
function addToCart(id, qty = 1) {
  const cart = getCart();
  const idx = cart.findIndex((i) => i.id === id);
  if (idx >= 0) cart[idx].qty += qty;
  else cart.push({ id, qty });
  setCart(cart);
}
function changeCartQty(id, delta) {
  let cart = getCart();
  cart = cart
    .map((i) =>
      i.id === id ? { ...i, qty: i.qty + delta } : i
    )
    .filter((i) => i.qty > 0);
  setCart(cart);
}
function removeFromCart(id) {
  let cart = getCart().filter((i) => i.id !== id);
  setCart(cart);
}
function renderCart() {
  const cart = getCart();
  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="font-size:13px;color:var(--text-soft);">Giỏ hàng trống. Hãy thêm vài game vào nhé!</p>';
    cartTotal.textContent = "$0.00";
    cartCount.textContent = "0";
    return;
  }
  let total = 0;
  let totalQty = 0;
  cart.forEach((line) => {
    const g = games.find((x) => x.id === line.id);
    if (!g) return;
    const effectivePrice =
      g.price === 0
        ? 0
        : g.price * (1 - g.discount / 100);
    total += effectivePrice * line.qty;
    totalQty += line.qty;

    const item = document.createElement("div");
    item.className = "cart-item";
    item.innerHTML = `
      <img src="${g.image}" alt="${g.title}" />
      <div class="cart-item-body">
        <strong>${g.title}</strong>
        <span>${g.genre} • ⭐ ${g.rating.toFixed(1)}</span>
        <span>${g.price === 0 ? "Miễn phí" : "$" + effectivePrice.toFixed(2)} x ${line.qty}</span>
        <div class="cart-item-actions">
          <button class="qty-btn" data-act="minus">-</button>
          <button class="qty-btn" data-act="plus">+</button>
          <button class="remove-btn" data-act="remove">Xóa</button>
        </div>
      </div>
    `;
    item
      .querySelector("[data-act='minus']")
      .addEventListener("click", () => changeCartQty(g.id, -1));
    item
      .querySelector("[data-act='plus']")
      .addEventListener("click", () => changeCartQty(g.id, 1));
    item
      .querySelector("[data-act='remove']")
      .addEventListener("click", () => removeFromCart(g.id));
    cartItems.appendChild(item);
  });
  cartTotal.textContent =
    total === 0 ? "$0.00" : "$" + total.toFixed(2);
  cartCount.textContent = totalQty.toString();
}

/* --------- Wishlist ---------- */
function getWishlist() {
  return loadLS(WISHLIST_KEY, []);
}
function setWishlist(list) {
  saveLS(WISHLIST_KEY, list);
  renderWishlist();
}
function toggleWishlist(id) {
  let list = getWishlist();
  if (list.includes(id)) {
    list = list.filter((x) => x !== id);
  } else {
    list.push(id);
  }
  setWishlist(list);
}
function renderWishlist() {
  const list = getWishlist();
  wishlistItems.innerHTML = "";
  wishlistCount.textContent = list.length.toString();
  if (list.length === 0) {
    wishlistItems.innerHTML =
      '<p style="font-size:13px;color:var(--text-soft);">Chưa có game nào trong danh sách yêu thích.</p>';
    return;
  }
  list.forEach((id) => {
    const g = games.find((x) => x.id === id);
    if (!g) return;
    const item = document.createElement("div");
    item.className = "wish-item";
    item.innerHTML = `
      <img src="${g.image}" alt="${g.title}" />
      <div class="wish-item-body">
        <strong>${g.title}</strong>
        <span>${g.genre} • ⭐ ${g.rating.toFixed(1)}</span>
        <span>${renderPrice(g)}</span>
        <div style="margin-top:4px;display:flex;gap:6px;flex-wrap:wrap;">
          <button class="primary-btn" data-act="buy">Thêm vào giỏ</button>
          <button class="ghost-btn" data-act="remove">Bỏ yêu thích</button>
        </div>
      </div>
    `;
    item
      .querySelector("[data-act='buy']")
      .addEventListener("click", () => addToCart(g.id, 1));
    item
      .querySelector("[data-act='remove']")
      .addEventListener("click", () => toggleWishlist(g.id));
    wishlistItems.appendChild(item);
  });
}

/* --------- Modal ---------- */
let currentModalGame = null;
function openGameModal(g) {
  currentModalGame = g;
  modalImage.src = g.image;
  modalTitle.textContent = g.title;
  modalDesc.textContent = g.desc;
  modalGenre.textContent = g.genre;
  modalRating.textContent = `⭐ ${g.rating.toFixed(1)}`;
  modalPrice.innerHTML = renderPrice(g);
  gameModal.showModal();
}
function closeGameModal() {
  if (gameModal.open) gameModal.close();
}

/* --------- Theme ---------- */
function applyTheme(theme) {
  document.querySelector(".app").dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "🌓" : "🌞";
}
function initTheme() {
  const saved = loadLS(THEME_KEY, null);
  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
  } else {
    applyTheme("dark");
  }
}

/* --------- Drawers ---------- */
function openDrawer(drawer) {
  drawer.classList.add("drawer--open");
  backdrop.classList.remove("hidden");
}
function closeDrawer(drawer) {
  drawer.classList.remove("drawer--open");
  if (
    !cartDrawer.classList.contains("drawer--open") &&
    !wishlistDrawer.classList.contains("drawer--open")
  ) {
    backdrop.classList.add("hidden");
  }
}

/* --------- Events ---------- */
function initEvents() {
  searchInput.addEventListener("input", renderGames);
  genreFilter.addEventListener("change", renderGames);
  sortSelect.addEventListener("change", renderGames);
  saleFilter.addEventListener("change", renderGames);
  ownedFilter.addEventListener("change", renderGames);
  priceRange.addEventListener("input", () => {
    priceRangeValue.textContent = priceRange.value;
    renderGames();
  });

  $$(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.dataset.chip === currentFilterChip) {
        currentFilterChip = "";
        chip.classList.remove("chip--active");
      } else {
        currentFilterChip = chip.dataset.chip;
        $$(".chip").forEach((c) => c.classList.remove("chip--active"));
        chip.classList.add("chip--active");
      }
      renderGames();
    });
  });

  heroRandomBtn.addEventListener("click", () => {
    setHero(randomGame());
  });

  cartBtn.addEventListener("click", () =>
    openDrawer(cartDrawer)
  );
  cartCloseBtn.addEventListener("click", () =>
    closeDrawer(cartDrawer)
  );
  wishlistBtn.addEventListener("click", () =>
    openDrawer(wishlistDrawer)
  );
  wishlistCloseBtn.addEventListener("click", () =>
    closeDrawer(wishlistDrawer)
  );

  backdrop.addEventListener("click", () => {
    closeDrawer(cartDrawer);
    closeDrawer(wishlistDrawer);
  });

  gameModalClose.addEventListener("click", closeGameModal);
  gameModal.addEventListener("click", (e) => {
    if (e.target === gameModal) closeGameModal();
  });

  modalWishlistBtn.addEventListener("click", () => {
    if (currentModalGame) toggleWishlist(currentModalGame.id);
  });
  modalAddCartBtn.addEventListener("click", () => {
    if (currentModalGame) addToCart(currentModalGame.id, 1);
  });

  themeToggle.addEventListener("click", () => {
    const current =
      document.querySelector(".app").dataset.theme;
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    saveLS(THEME_KEY, next);
  });

  checkoutBtn.addEventListener("click", () => {
    alert(
      "Đây chỉ là demo frontend, không có thanh toán thật. Giỏ hàng sẽ được xóa."
    );
    setCart([]);
  });
}

/* --------- Init ---------- */
function init() {
  computeStats();
  buildGenreOptions();
  buildPlatformPills();
  initTheme();

  priceRangeValue.textContent = priceRange.value;
  setHero(pickFeaturedGame());

  renderGames();
  renderCart();
  renderWishlist();
  initEvents();
}

document.addEventListener("DOMContentLoaded", init);

function searchGame(query) {
    const filteredGames = games.filter(game => game.title.toLowerCase().includes(query.toLowerCase()));
    console.log(filteredGames); // For now, it logs the filtered games to the console
}
