/* ==========================================================================
   Lumière Gallery — Vanilla JavaScript Application
   Full interactive filtering, search, sorting, layouts, favorites & lightbox
   ========================================================================== */

(() => {
  "use strict";

  const PHOTOS = [
    {
      id: "misty-pine-ridge",
      title: "Misty Pine Ridge",
      category: "Nature",
      photographer: "Julian Mercer",
      location: "Sierra Nevada, USA",
      year: 2026,
      src: "images/misty-pine-ridge.jpg",
      camera: "Hasselblad X2D 100C",
      settings: "55mm · f/5.6 · 1/160s · ISO 100",
      description: "First light skims across layered alpine ridges as valley fog drifts gently between ancient pine canopies.",
      tags: ["forest", "mist", "dawn", "mountains", "pine"],
      featured: true
    },
    {
      id: "brutalist-concrete-light",
      title: "Atrium in Diagonal Light",
      category: "Architecture",
      photographer: "Clara Lindholm",
      location: "Basel, Switzerland",
      year: 2026,
      src: "images/brutalist-concrete-light.jpg",
      camera: "Leica M11",
      settings: "28mm · f/4.0 · 1/125s · ISO 200",
      description: "An afternoon shaft of sunlight slices across curved architectural concrete, uniting warm stone geometry with silence.",
      tags: ["concrete", "museum", "sunlight", "minimal", "interior"],
      featured: true
    },
    {
      id: "tokyo-rain-alley",
      title: "Lanterns After Rain",
      category: "Urban",
      photographer: "Kenji Takahashi",
      location: "Kyoto, Japan",
      year: 2025,
      src: "images/tokyo-rain-alley.jpg",
      camera: "Fujifilm GFX 100S",
      settings: "45mm · f/2.8 · 1/60s · ISO 800",
      description: "Blue hour settles over a quiet wooden lane as amber paper lanterns mirror softly in rain-slicked flagstones.",
      tags: ["rain", "lanterns", "night", "alley", "japan"],
      featured: true
    },
    {
      id: "basalt-sea-stacks",
      title: "Basalt Sentinels",
      category: "Coastal",
      photographer: "Soren Halvorsen",
      location: "Vík, Iceland",
      year: 2026,
      src: "images/basalt-sea-stacks.jpg",
      camera: "Phase One XF IQ4",
      settings: "80mm · f/8.0 · 1/4s · ISO 64",
      description: "Volcanic basalt towers rise from churning North Atlantic surf beneath heavy slate dawn clouds.",
      tags: ["ocean", "waves", "cliffs", "iceland", "moody"],
      featured: true
    },
    {
      id: "desert-dune-shadow",
      title: "Ochre Dune Crest",
      category: "Nature",
      photographer: "Amara Osei",
      location: "Sossusvlei, Namibia",
      year: 2025,
      src: "images/desert-dune-shadow.jpg",
      camera: "Sony A7R V",
      settings: "70mm · f/8.0 · 1/500s · ISO 100",
      description: "Low sunset light carves a razor-sharp ribbon dividing sunlit terracotta sand from deep indigo shadow.",
      tags: ["desert", "dunes", "shadow", "sunset", "minimal"],
      featured: false
    },
    {
      id: "terracotta-courtyard",
      title: "Terracotta Arches",
      category: "Architecture",
      photographer: "Mateo Delgado",
      location: "Mallorca, Spain",
      year: 2025,
      src: "images/terracotta-courtyard.jpg",
      camera: "Leica SL2-S",
      settings: "35mm · f/5.6 · 1/320s · ISO 100",
      description: "Sun-warmed plaster arches frame a quiet limestone courtyard anchored by a solitary olive tree in shadow.",
      tags: ["terracotta", "arches", "courtyard", "olive", "spain"],
      featured: false
    },
    {
      id: "calm-pier-dawn",
      title: "Still Horizon Pier",
      category: "Coastal",
      photographer: "Hannah Brooks",
      location: "Outer Banks, USA",
      year: 2024,
      src: "images/calm-pier-dawn.jpg",
      camera: "Canon EOS R5",
      settings: "50mm · f/7.1 · 1/200s · ISO 100",
      description: "A weathered timber jetty reaches into glassy dawn water where pale blush sky and sea dissolve into haze.",
      tags: ["pier", "calm", "horizon", "pastel", "dawn"],
      featured: false
    },
    {
      id: "ceramic-still-life",
      title: "Vessels & Olive",
      category: "Minimal",
      photographer: "Elena Novak",
      location: "Copenhagen, Denmark",
      year: 2026,
      src: "images/ceramic-still-life.jpg",
      camera: "Hasselblad 500C/M",
      settings: "80mm · f/4.0 · 1/125s · ISO 160",
      description: "Two hand-thrown stoneware vessels rest on honed travertine beneath gentle north window light.",
      tags: ["ceramic", "still life", "olive", "stone", "warm"],
      featured: false
    },
    {
      id: "glass-timber-pavilion",
      title: "Cedar Lake Pavilion",
      category: "Architecture",
      photographer: "Noah Bennett",
      location: "Muskoka, Canada",
      year: 2026,
      src: "images/glass-timber-pavilion.jpg",
      camera: "Sony A7R V",
      settings: "24mm · f/4.0 · 1/15s · ISO 250",
      description: "Warm interior cedar glows like a lantern across a mist-draped lake surrounded by quiet evergreens at dusk.",
      tags: ["pavilion", "lake", "reflection", "dusk", "timber"],
      featured: false
    },
    {
      id: "tram-golden-hour",
      title: "Hillside Tram 28",
      category: "Urban",
      photographer: "Sofia Ferreira",
      location: "Lisbon, Portugal",
      year: 2025,
      src: "images/tram-golden-hour.jpg",
      camera: "Nikon Z8",
      settings: "50mm · f/4.0 · 1/400s · ISO 125",
      description: "A vintage ochre streetcar climbs curving cobblestone rails as golden afternoon light washes pastel facades.",
      tags: ["tram", "lisbon", "golden hour", "street", "vintage"],
      featured: false
    },
    {
      id: "autumn-moss-stream",
      title: "Copper Leaf Cascade",
      category: "Nature",
      photographer: "Liam Fraser",
      location: "Olympic Peninsula, USA",
      year: 2024,
      src: "images/autumn-moss-stream.jpg",
      camera: "Fujifilm X-T5",
      settings: "33mm · f/11 · 1.2s · ISO 125",
      description: "A long-exposure forest creek weaves smoothly around moss-draped stone scattered with autumn maple leaves.",
      tags: ["forest", "stream", "waterfall", "autumn", "moss"],
      featured: false
    },
    {
      id: "staircase-spiral-shadow",
      title: "Fibonacci Stair",
      category: "Minimal",
      photographer: "Claire Beaumont",
      location: "Paris, France",
      year: 2026,
      src: "images/staircase-spiral-shadow.jpg",
      camera: "Leica Q3",
      settings: "28mm · f/5.6 · 1/100s · ISO 160",
      description: "An overhead view dissolves a carved limestone staircase into pure tonal spiral curves bathed in skylight.",
      tags: ["spiral", "staircase", "geometry", "ivory", "overhead"],
      featured: false
    }
  ];

  const STORAGE_KEYS = {
    favorites: "lumiere_favorites_v1",
    theme: "lumiere_theme_v1",
    view: "lumiere_view_v1"
  };

  const CATEGORIES = ["All", "Nature", "Architecture", "Urban", "Coastal", "Minimal"];
  const FEATURED_PHOTOS = PHOTOS.filter((p) => p.featured);
  const SLIDESHOW_INTERVAL_MS = 4000;

  // Application State
  const state = {
    category: "All",
    search: "",
    sort: "featured",
    view: loadStorage(STORAGE_KEYS.view, "grid"),
    favoritesOnly: false,
    favorites: new Set(loadJSON(STORAGE_KEYS.favorites, [])),
    customOrder: PHOTOS.map((p) => p.id),
    filtered: [...PHOTOS],
    heroIndex: 0,
    lightboxOpen: false,
    lightboxIndex: 0,
    infoOpen: false,
    zoomed: false,
    slideshowTimer: null,
    isPlaying: false,
    lastFocusedEl: null
  };

  // DOM References
  const el = {
    siteHeader: document.getElementById("siteHeader"),
    themeToggle: document.getElementById("themeToggle"),
    shortcutsBtn: document.getElementById("shortcutsBtn"),
    footerShortcutsBtn: document.getElementById("footerShortcutsBtn"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
    mobileSlideshowBtn: document.getElementById("mobileSlideshowBtn"),
    mobileFavoritesBtn: document.getElementById("mobileFavoritesBtn"),

    statTotalWorks: document.getElementById("statTotalWorks"),
    statTotalCategories: document.getElementById("statTotalCategories"),
    statSavedWorks: document.getElementById("statSavedWorks"),

    featuredImageBtn: document.getElementById("featuredImageBtn"),
    featuredImg: document.getElementById("featuredImg"),
    featuredIndex: document.getElementById("featuredIndex"),
    featuredTitle: document.getElementById("featuredTitle"),
    featuredSubtitle: document.getElementById("featuredSubtitle"),
    heroPrevBtn: document.getElementById("heroPrevBtn"),
    heroNextBtn: document.getElementById("heroNextBtn"),
    startSlideshowBtn: document.getElementById("startSlideshowBtn"),

    resultCount: document.getElementById("resultCount"),
    favoritesFilterBtn: document.getElementById("favoritesFilterBtn"),
    favFilterCount: document.getElementById("favFilterCount"),
    shuffleBtn: document.getElementById("shuffleBtn"),
    viewGridBtn: document.getElementById("viewGridBtn"),
    viewMasonryBtn: document.getElementById("viewMasonryBtn"),

    filterTabs: document.getElementById("filterTabs"),
    searchInput: document.getElementById("searchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    sortSelect: document.getElementById("sortSelect"),

    galleryGrid: document.getElementById("galleryGrid"),
    emptyState: document.getElementById("emptyState"),
    emptyStateText: document.getElementById("emptyStateText"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    gridFooterBar: document.getElementById("gridFooterBar"),
    galleryPrevBtn: document.getElementById("galleryPrevBtn"),
    galleryNextBtn: document.getElementById("galleryNextBtn"),
    openFirstBtn: document.getElementById("openFirstBtn"),

    collectionsGrid: document.getElementById("collectionsGrid"),
    viewAllCollectionsBtn: document.getElementById("viewAllCollectionsBtn"),
    footerCategoryLinks: document.getElementById("footerCategoryLinks"),
    backToTopBtn: document.getElementById("backToTopBtn"),

    lightbox: document.getElementById("lightbox"),
    lightboxBackdrop: document.getElementById("lightboxBackdrop"),
    lightboxCounter: document.getElementById("lightboxCounter"),
    lightboxTitleMini: document.getElementById("lightboxTitleMini"),
    lbSlideshowBtn: document.getElementById("lbSlideshowBtn"),
    lbZoomBtn: document.getElementById("lbZoomBtn"),
    lbFavoriteBtn: document.getElementById("lbFavoriteBtn"),
    lbDownloadBtn: document.getElementById("lbDownloadBtn"),
    lbShareBtn: document.getElementById("lbShareBtn"),
    lbInfoBtn: document.getElementById("lbInfoBtn"),
    lbCloseBtn: document.getElementById("lbCloseBtn"),
    lbProgressBar: document.getElementById("lbProgressBar"),
    lightboxStage: document.getElementById("lightboxStage"),
    lbPrevBtn: document.getElementById("lbPrevBtn"),
    lbNextBtn: document.getElementById("lbNextBtn"),
    lbImgWrap: document.getElementById("lbImgWrap"),
    lbImage: document.getElementById("lbImage"),
    lbLoader: document.getElementById("lbLoader"),
    lbCategory: document.getElementById("lbCategory"),
    lbArtist: document.getElementById("lbArtist"),
    lbLocation: document.getElementById("lbLocation"),
    lbInfoPanel: document.getElementById("lbInfoPanel"),
    lbInfoCategory: document.getElementById("lbInfoCategory"),
    lbInfoTitle: document.getElementById("lbInfoTitle"),
    lbInfoDesc: document.getElementById("lbInfoDesc"),
    lbInfoArtist: document.getElementById("lbInfoArtist"),
    lbInfoLocation: document.getElementById("lbInfoLocation"),
    lbInfoYear: document.getElementById("lbInfoYear"),
    lbInfoCamera: document.getElementById("lbInfoCamera"),
    lbInfoSettings: document.getElementById("lbInfoSettings"),
    lbInfoTags: document.getElementById("lbInfoTags"),
    lbThumbs: document.getElementById("lbThumbs"),

    shortcutsModal: document.getElementById("shortcutsModal"),
    shortcutsBackdrop: document.getElementById("shortcutsBackdrop"),
    closeShortcutsBtn: document.getElementById("closeShortcutsBtn"),

    toastRegion: document.getElementById("toastRegion")
  };

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */

  function loadStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function debounce(fn, delay = 140) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    // Keep at most one visible toast for crisp, uncluttered feedback
    el.toastRegion.querySelectorAll(".toast").forEach((node) => node.remove());

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastRegion.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add("is-visible");
    });

    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  /* --------------------------------------------------------------------------
     Theme Management
     -------------------------------------------------------------------------- */

  function initTheme() {
    const saved = loadStorage(STORAGE_KEYS.theme, null);
    const preferred = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    applyTheme(preferred, false);
  }

  function applyTheme(theme, notify = true) {
    document.documentElement.setAttribute("data-theme", theme);
    saveStorage(STORAGE_KEYS.theme, theme);
    el.themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
    if (notify) {
      showToast(theme === "dark" ? "Dark gallery mode enabled" : "Light gallery mode enabled");
    }
  }

  /* --------------------------------------------------------------------------
     Hero Featured Showcase
     -------------------------------------------------------------------------- */

  function renderHeroFeatured(animate = false) {
    const item = FEATURED_PHOTOS[state.heroIndex];
    if (!item) return;

    const update = () => {
      el.featuredImg.src = item.src;
      el.featuredImg.alt = `${item.title} by ${item.photographer}`;
      el.featuredIndex.textContent = `${String(state.heroIndex + 1).padStart(2, "0")} / ${String(FEATURED_PHOTOS.length).padStart(2, "0")}`;
      el.featuredTitle.textContent = item.title;
      el.featuredSubtitle.textContent = `${item.category} · ${item.photographer}`;
    };

    if (animate) {
      el.featuredImageBtn.classList.add("is-fading");
      setTimeout(() => {
        update();
        el.featuredImageBtn.classList.remove("is-fading");
      }, 150);
    } else {
      update();
    }
  }

  function stepHero(delta) {
    state.heroIndex = (state.heroIndex + delta + FEATURED_PHOTOS.length) % FEATURED_PHOTOS.length;
    renderHeroFeatured(true);
  }

  /* --------------------------------------------------------------------------
     Category Counts, Filter Tabs, Collections & Footer Links
     -------------------------------------------------------------------------- */

  function getCategoryCount(category) {
    if (category === "All") return PHOTOS.length;
    return PHOTOS.filter((p) => p.category === category).length;
  }

  function renderFilterTabs() {
    el.filterTabs.innerHTML = CATEGORIES.map((cat) => {
      const isActive = !state.favoritesOnly && state.category === cat;
      const count = getCategoryCount(cat);
      return `
        <button
          type="button"
          class="filter-tab${isActive ? " is-active" : ""}"
          role="tab"
          aria-selected="${isActive}"
          data-category="${escapeHTML(cat)}"
        >
          <span>${escapeHTML(cat)}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  function renderCollections() {
    const realCategories = CATEGORIES.filter((c) => c !== "All");
    el.collectionsGrid.innerHTML = realCategories.map((cat) => {
      const sample = PHOTOS.find((p) => p.category === cat);
      const count = getCategoryCount(cat);
      return `
        <button type="button" class="collection-card" data-category="${escapeHTML(cat)}">
          <div class="collection-thumb">
            <img src="${escapeHTML(sample.src)}" alt="${escapeHTML(cat)} photography collection" loading="eager" />
          </div>
          <div class="collection-info">
            <span class="collection-name">${escapeHTML(cat)}</span>
            <span class="collection-count">${count} ${count === 1 ? "work" : "works"}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  function renderFooterCategories() {
    el.footerCategoryLinks.innerHTML = CATEGORIES.map((cat) => `
      <button type="button" class="footer-cat-link" data-category="${escapeHTML(cat)}">${escapeHTML(cat)}</button>
    `).join("");
  }

  /* --------------------------------------------------------------------------
     Filtering, Searching & Sorting
     -------------------------------------------------------------------------- */

  function computeFiltered() {
    const query = state.search.trim().toLowerCase();
    const orderMap = new Map(state.customOrder.map((id, idx) => [id, idx]));

    let list = PHOTOS.filter((photo) => {
      if (state.favoritesOnly && !state.favorites.has(photo.id)) return false;
      if (!state.favoritesOnly && state.category !== "All" && photo.category !== state.category) {
        return false;
      }
      if (query) {
        const haystack = [
          photo.title,
          photo.category,
          photo.photographer,
          photo.location,
          photo.description,
          ...photo.tags
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    switch (state.sort) {
      case "title-asc":
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "title-desc":
        list.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "newest":
        list.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
        break;
      case "featured":
      default:
        list.sort((a, b) => (orderMap.get(a.id) ?? 0) - (orderMap.get(b.id) ?? 0));
        break;
    }

    state.filtered = list;
  }

  function updateStatsAndCounters() {
    const favCount = state.favorites.size;
    el.statTotalWorks.textContent = String(PHOTOS.length);
    el.statTotalCategories.textContent = String(CATEGORIES.length - 1);
    el.statSavedWorks.textContent = String(favCount);
    el.favFilterCount.textContent = String(favCount);
    el.favoritesFilterBtn.setAttribute("aria-pressed", String(state.favoritesOnly));

    const count = state.filtered.length;
    const scopeLabel = state.favoritesOnly
      ? "saved favorites"
      : state.category === "All"
        ? "photographs"
        : `${state.category.toLowerCase()} photographs`;

    el.resultCount.textContent = state.search.trim()
      ? `Showing ${count} ${count === 1 ? "result" : "results"} for “${state.search.trim()}”`
      : `Showing ${count} of ${PHOTOS.length} ${scopeLabel}`;
  }

  function renderGallery() {
    computeFiltered();
    updateStatsAndCounters();
    renderFilterTabs();

    el.galleryGrid.setAttribute("data-view", state.view);
    el.viewGridBtn.classList.toggle("is-active", state.view === "grid");
    el.viewGridBtn.setAttribute("aria-pressed", String(state.view === "grid"));
    el.viewMasonryBtn.classList.toggle("is-active", state.view === "masonry");
    el.viewMasonryBtn.setAttribute("aria-pressed", String(state.view === "masonry"));

    if (state.filtered.length === 0) {
      el.galleryGrid.innerHTML = "";
      el.emptyState.hidden = false;
      el.gridFooterBar.hidden = true;
      if (state.favoritesOnly && state.favorites.size === 0) {
        el.emptyStateText.textContent = "Click the heart icon on any photograph to save it to your favorites.";
      } else {
        el.emptyStateText.textContent = "Try adjusting your search query or switching to a different category.";
      }
      return;
    }

    el.emptyState.hidden = true;
    el.gridFooterBar.hidden = false;

    el.galleryGrid.innerHTML = state.filtered.map((photo, index) => {
      const isFav = state.favorites.has(photo.id);
      return `
        <article
          class="gallery-card"
          role="listitem"
          style="--stagger: ${Math.min(index, 10)}"
          data-id="${escapeHTML(photo.id)}"
        >
          <div class="card-media">
            <button
              type="button"
              class="card-open-btn"
              data-open-index="${index}"
              aria-label="Open ${escapeHTML(photo.title)} by ${escapeHTML(photo.photographer)} in lightbox"
            >
              <img
                class="card-image"
                src="${escapeHTML(photo.src)}"
                alt="${escapeHTML(photo.title)} — ${escapeHTML(photo.description)}"
                loading="eager"
              />
              <span class="card-overlay" aria-hidden="true">
                <span class="card-overlay-cta">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                  View frame
                </span>
              </span>
            </button>

            <div class="card-quick-actions">
              <button
                type="button"
                class="card-action-btn${isFav ? " is-favorited" : ""}"
                data-fav-id="${escapeHTML(photo.id)}"
                aria-label="${isFav ? "Remove from favorites" : "Save to favorites"}"
                aria-pressed="${isFav}"
                title="${isFav ? "Remove favorite" : "Save favorite"}"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              <a
                class="card-action-btn"
                href="${escapeHTML(photo.src)}"
                download="${escapeHTML(photo.id)}.jpg"
                aria-label="Download ${escapeHTML(photo.title)}"
                title="Download"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </a>
            </div>
          </div>

          <div class="card-body">
            <div class="card-meta">
              <h3 class="card-title">${escapeHTML(photo.title)}</h3>
              <p class="card-subtitle">${escapeHTML(photo.photographer)} · ${photo.year}</p>
            </div>
            <button
              type="button"
              class="card-category-tag"
              data-category="${escapeHTML(photo.category)}"
              title="Filter by ${escapeHTML(photo.category)}"
            >
              ${escapeHTML(photo.category)}
            </button>
          </div>
        </article>
      `;
    }).join("");
  }

  function selectCategory(category, scrollToGallery = false) {
    state.favoritesOnly = false;
    state.category = category;
    renderGallery();
    if (scrollToGallery) {
      document.getElementById("gallery").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function toggleFavorite(photoId) {
    if (!photoId) return;
    const photo = PHOTOS.find((p) => p.id === photoId);
    if (state.favorites.has(photoId)) {
      state.favorites.delete(photoId);
      showToast(photo ? `Removed “${photo.title}” from favorites` : "Removed from favorites");
    } else {
      state.favorites.add(photoId);
      showToast(photo ? `Saved “${photo.title}” to favorites` : "Saved to favorites");
    }
    saveStorage(STORAGE_KEYS.favorites, JSON.stringify([...state.favorites]));
    renderGallery();
    if (state.lightboxOpen) {
      syncLightboxFavorite();
      // Keep lightbox index valid if filtering by favorites and removing current item
      if (state.favoritesOnly && state.filtered.length === 0) {
        closeLightbox();
      } else if (state.favoritesOnly) {
        state.lightboxIndex = Math.min(state.lightboxIndex, state.filtered.length - 1);
        updateLightboxContent();
        renderLightboxThumbs();
      }
    }
  }

  function shuffleGallery() {
    const arr = [...state.customOrder];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    state.customOrder = arr;
    state.sort = "featured";
    el.sortSelect.value = "featured";
    renderGallery();
    showToast("Gallery order shuffled");
  }

  function setViewMode(mode) {
    if (state.view === mode) return;
    state.view = mode;
    saveStorage(STORAGE_KEYS.view, mode);
    el.galleryGrid.setAttribute("data-view", mode);
    el.viewGridBtn.classList.toggle("is-active", mode === "grid");
    el.viewGridBtn.setAttribute("aria-pressed", String(mode === "grid"));
    el.viewMasonryBtn.classList.toggle("is-active", mode === "masonry");
    el.viewMasonryBtn.setAttribute("aria-pressed", String(mode === "masonry"));
    showToast(mode === "masonry" ? "Masonry view active" : "Grid view active");
  }

  function resetFilters() {
    state.category = "All";
    state.search = "";
    state.sort = "featured";
    state.favoritesOnly = false;
    el.searchInput.value = "";
    el.searchClearBtn.hidden = true;
    el.sortSelect.value = "featured";
    renderGallery();
    showToast("Filters reset");
  }

  /* --------------------------------------------------------------------------
     Lightbox Viewer
     -------------------------------------------------------------------------- */

  function openLightbox(index = 0, autoPlay = false) {
    if (state.filtered.length === 0) {
      showToast("No photographs match the current filter");
      return;
    }

    state.lastFocusedEl = document.activeElement;
    state.lightboxIndex = ((index % state.filtered.length) + state.filtered.length) % state.filtered.length;
    state.lightboxOpen = true;
    resetZoom();

    el.lightbox.hidden = false;
    el.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    renderLightboxThumbs();
    updateLightboxContent();
    warmFilteredCache();

    requestAnimationFrame(() => {
      el.lightbox.classList.add("is-open");
      el.lbCloseBtn.focus();
    });

    if (autoPlay) {
      startSlideshow();
    }
  }

  function openLightboxById(photoId) {
    let idx = state.filtered.findIndex((p) => p.id === photoId);
    if (idx === -1) {
      // Reset filters temporarily so the requested featured photo is visible
      state.category = "All";
      state.search = "";
      state.favoritesOnly = false;
      el.searchInput.value = "";
      el.searchClearBtn.hidden = true;
      renderGallery();
      idx = state.filtered.findIndex((p) => p.id === photoId);
    }
    if (idx !== -1) openLightbox(idx, false);
  }

  const loadedImageCache = new Map(); // src -> loaded HTMLImageElement
  const inFlightPreloads = new Map(); // src -> Promise<HTMLImageElement>
  let lightboxLoadToken = 0;

  function getReadyImage(src) {
    const cached = loadedImageCache.get(src);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      return cached;
    }

    // Check synchronously if the browser already has a decoded copy in memory
    const probe = new Image();
    probe.src = src;
    if (probe.complete && probe.naturalWidth > 0) {
      loadedImageCache.set(src, probe);
      return probe;
    }

    return null;
  }

  function preloadImage(src) {
    const cached = loadedImageCache.get(src);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      return Promise.resolve(cached);
    }

    const inFlight = inFlightPreloads.get(src);
    if (inFlight) {
      return inFlight;
    }

    const img = new Image();
    const promise = new Promise((resolve, reject) => {
      img.onload = () => {
        inFlightPreloads.delete(src);
        loadedImageCache.set(src, img);
        // Hint off-thread decode without blocking readiness
        if (typeof img.decode === "function") {
          img.decode().catch(() => {});
        }
        resolve(img);
      };

      img.onerror = () => {
        inFlightPreloads.delete(src);
        reject(new Error(`Failed to load ${src}`));
      };

      img.src = src;

      if (img.complete && img.naturalWidth > 0) {
        inFlightPreloads.delete(src);
        loadedImageCache.set(src, img);
        resolve(img);
      }
    });

    inFlightPreloads.set(src, promise);
    return promise;
  }

  function setLightboxLoading(isLoading) {
    el.lbLoader.hidden = !isLoading;
    el.lbImgWrap.classList.toggle("is-loading", isLoading);
    if (el.lbImage) {
      el.lbImage.classList.toggle("is-loading", isLoading);
    }
  }

  function detachActiveLightboxImage() {
    const active = el.lbImgWrap.querySelector("img");
    if (!active) return;
    active.removeAttribute("id");
    active.style.transformOrigin = "center center";
    active.classList.remove("is-loading");
    active.remove();
  }

  function mountLightboxImage(img, photo) {
    if (el.lbImage !== img) {
      detachActiveLightboxImage();
      img.id = "lbImage";
      img.classList.remove("is-loading");
      img.style.transformOrigin = "center center";
      img.dataset.retryCount = "0";
      el.lbImgWrap.insertBefore(img, el.lbLoader);
      el.lbImage = img;
    }
    el.lbImage.alt = `${photo.title} by ${photo.photographer}`;
    setLightboxLoading(false);
  }

  function updateLightboxInfoPanel(photo) {
    el.lbInfoCategory.textContent = photo.category;
    el.lbInfoTitle.textContent = photo.title;
    el.lbInfoDesc.textContent = photo.description;
    el.lbInfoArtist.textContent = photo.photographer;
    el.lbInfoLocation.textContent = photo.location;
    el.lbInfoYear.textContent = String(photo.year);
    el.lbInfoCamera.textContent = photo.camera;
    el.lbInfoSettings.textContent = photo.settings;
    el.lbInfoTags.innerHTML = photo.tags.map((tag) => `
      <button type="button" class="lb-tag-btn" data-tag="${escapeHTML(tag)}">#${escapeHTML(tag)}</button>
    `).join("");
  }

  function updateLightboxMetadata(photo) {
    el.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${state.filtered.length}`;
    el.lightboxTitleMini.textContent = photo.title;
    el.lbCategory.textContent = photo.category;
    el.lbArtist.textContent = photo.photographer;
    el.lbLocation.textContent = photo.location;

    el.lbDownloadBtn.href = photo.src;
    el.lbDownloadBtn.setAttribute("download", `${photo.id}.jpg`);

    // Update details panel immediately when open (skip redundant innerHTML work when hidden)
    if (state.infoOpen) {
      updateLightboxInfoPanel(photo);
    }

    syncLightboxFavorite();

    // Highlight active thumbnail immediately without competing smooth-scroll animations
    const thumbs = el.lbThumbs.querySelectorAll(".lb-thumb-btn");
    thumbs.forEach((btn, idx) => {
      const active = idx === state.lightboxIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-current", active ? "true" : "false");
      if (active) {
        btn.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
      }
    });
  }

  function closeLightbox() {
    if (!state.lightboxOpen) return;
    lightboxLoadToken += 1;
    stopSlideshow();
    resetZoom();
    setLightboxLoading(false);
    state.lightboxOpen = false;
    el.lightbox.classList.remove("is-open");
    el.lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");

    setTimeout(() => {
      if (!state.lightboxOpen) {
        el.lightbox.hidden = true;
      }
    }, 280);

    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function nextImage() {
    if (state.filtered.length <= 1) return;
    resetZoom();
    state.lightboxIndex = (state.lightboxIndex + 1) % state.filtered.length;
    updateLightboxContent();
    if (state.isPlaying) {
      restartSlideshowProgress();
    }
  }

  function previousImage() {
    if (state.filtered.length <= 1) return;
    resetZoom();
    state.lightboxIndex = (state.lightboxIndex - 1 + state.filtered.length) % state.filtered.length;
    updateLightboxContent();
    if (state.isPlaying) {
      restartSlideshowProgress();
    }
  }

  function stepLightbox(delta) {
    if (delta >= 0) {
      nextImage();
    } else {
      previousImage();
    }
  }

  function updateLightboxContent() {
    const photo = state.filtered[state.lightboxIndex];
    if (!photo) return;

    const token = ++lightboxLoadToken;
    updateLightboxMetadata(photo);

    // Preload next & previous images immediately using persistent Image objects
    preloadAdjacent();

    // Fast path: already loaded in memory — swap the actual decoded Image node synchronously (0ms)
    const readyImg = getReadyImage(photo.src);
    if (readyImg) {
      mountLightboxImage(readyImg, photo);
      return;
    }

    // Not ready yet: immediately clear the old image and show the loading spinner
    detachActiveLightboxImage();
    const placeholder = new Image();
    placeholder.id = "lbImage";
    placeholder.alt = "";
    placeholder.classList.add("is-loading");
    el.lbImgWrap.insertBefore(placeholder, el.lbLoader);
    el.lbImage = placeholder;
    setLightboxLoading(true);

    preloadImage(photo.src)
      .then((loadedImg) => {
        if (token !== lightboxLoadToken || !state.lightboxOpen) return;
        mountLightboxImage(loadedImg, photo);
      })
      .catch(() => {
        if (token !== lightboxLoadToken || !state.lightboxOpen) return;
        setLightboxLoading(false);
        el.lbImage.classList.remove("is-loading");
        el.lbImage.alt = `Unable to load ${photo.title}`;
        showToast(`Could not load “${photo.title}”`);
      });
  }

  function preloadAdjacent() {
    if (state.filtered.length <= 1) return;
    const len = state.filtered.length;
    const indices = [
      (state.lightboxIndex + 1) % len,
      (state.lightboxIndex - 1 + len) % len
    ];
    indices.forEach((idx) => {
      const p = state.filtered[idx];
      if (p && p.src) {
        preloadImage(p.src).catch(() => {});
      }
    });
  }

  function warmFilteredCache() {
    state.filtered.forEach((p) => {
      if (p && p.src && !loadedImageCache.has(p.src)) {
        preloadImage(p.src).catch(() => {});
      }
    });
  }

  function syncLightboxFavorite() {
    const photo = state.filtered[state.lightboxIndex];
    const isFav = photo ? state.favorites.has(photo.id) : false;
    el.lbFavoriteBtn.setAttribute("aria-pressed", String(isFav));
    el.lbFavoriteBtn.setAttribute("aria-label", isFav ? "Remove from favorites" : "Save to favorites");
  }

  function renderLightboxThumbs() {
    el.lbThumbs.innerHTML = state.filtered.map((photo, idx) => `
      <button
        type="button"
        class="lb-thumb-btn${idx === state.lightboxIndex ? " is-active" : ""}"
        data-thumb-index="${idx}"
        aria-label="View ${escapeHTML(photo.title)}"
      >
        <img src="${escapeHTML(photo.src)}" alt="" loading="eager" />
      </button>
    `).join("");
  }

  /* Zoom & Pan */
  function toggleZoom() {
    if (el.lbImgWrap.classList.contains("is-loading")) return;
    state.zoomed = !state.zoomed;
    el.lbImgWrap.classList.toggle("is-zoomed", state.zoomed);
    el.lbZoomBtn.classList.toggle("is-active", state.zoomed);
    if (!state.zoomed) {
      el.lbImage.style.transformOrigin = "center center";
    }
  }

  function resetZoom() {
    state.zoomed = false;
    el.lbImgWrap.classList.remove("is-zoomed");
    el.lbZoomBtn.classList.remove("is-active");
    el.lbImage.style.transformOrigin = "center center";
  }

  /* Slideshow */
  function startSlideshow() {
    if (state.filtered.length <= 1) {
      showToast("Add more photos to start a slideshow");
      return;
    }
    state.isPlaying = true;
    el.lbSlideshowBtn.classList.add("is-playing");
    el.lbSlideshowBtn.setAttribute("aria-label", "Pause slideshow");
    restartSlideshowProgress();

    clearInterval(state.slideshowTimer);
    state.slideshowTimer = setInterval(() => {
      nextImage();
    }, SLIDESHOW_INTERVAL_MS);

    showToast("Slideshow started");
  }

  function stopSlideshow() {
    if (!state.isPlaying && !state.slideshowTimer) return;
    state.isPlaying = false;
    clearInterval(state.slideshowTimer);
    state.slideshowTimer = null;
    el.lbSlideshowBtn.classList.remove("is-playing");
    el.lbSlideshowBtn.setAttribute("aria-label", "Play slideshow");
    el.lbProgressBar.classList.remove("is-running");
  }

  function toggleSlideshow() {
    if (state.isPlaying) {
      stopSlideshow();
      showToast("Slideshow paused");
    } else {
      startSlideshow();
    }
  }

  function restartSlideshowProgress() {
    el.lbProgressBar.classList.remove("is-running");
    // Trigger reflow to restart CSS progress animation cleanly
    void el.lbProgressBar.offsetWidth;
    el.lbProgressBar.classList.add("is-running");
  }

  /* Info Drawer */
  function toggleInfoPanel() {
    state.infoOpen = !state.infoOpen;
    el.lbInfoPanel.hidden = !state.infoOpen;
    el.lbInfoBtn.setAttribute("aria-expanded", String(state.infoOpen));
    el.lbInfoBtn.classList.toggle("is-active", state.infoOpen);
    if (state.infoOpen) {
      const photo = state.filtered[state.lightboxIndex];
      if (photo) updateLightboxInfoPanel(photo);
    }
  }

  /* Share Link */
  async function copyShareLink() {
    const photo = state.filtered[state.lightboxIndex];
    if (!photo) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#${encodeURIComponent(photo.id)}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = shareUrl;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      showToast(`Link copied for “${photo.title}”`);
    } catch {
      showToast("Share link ready in address bar");
      history.replaceState(null, "", `#${encodeURIComponent(photo.id)}`);
    }
  }

  /* Shortcuts Modal */
  function openShortcutsModal() {
    el.shortcutsModal.hidden = false;
    el.closeShortcutsBtn.focus();
  }

  function closeShortcutsModal() {
    el.shortcutsModal.hidden = true;
  }

  /* Mobile Nav */
  function closeMobileNav() {
    el.mobileNav.hidden = true;
    el.mobileMenuBtn.setAttribute("aria-expanded", "false");
    el.mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
  }

  /* --------------------------------------------------------------------------
     Event Binding
     -------------------------------------------------------------------------- */

  function bindEvents() {
    // Sticky header border on scroll
    window.addEventListener("scroll", () => {
      el.siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });

    // Theme toggle
    el.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    // Shortcuts modal triggers
    el.shortcutsBtn.addEventListener("click", openShortcutsModal);
    el.footerShortcutsBtn.addEventListener("click", openShortcutsModal);
    el.closeShortcutsBtn.addEventListener("click", closeShortcutsModal);
    el.shortcutsBackdrop.addEventListener("click", closeShortcutsModal);

    // Mobile menu
    el.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = el.mobileMenuBtn.getAttribute("aria-expanded") === "true";
      el.mobileNav.hidden = isOpen;
      el.mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
      el.mobileMenuBtn.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    });

    el.mobileNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMobileNav();
    });

    el.mobileSlideshowBtn.addEventListener("click", () => {
      closeMobileNav();
      openLightbox(0, true);
    });

    el.mobileFavoritesBtn.addEventListener("click", () => {
      closeMobileNav();
      state.favoritesOnly = true;
      renderGallery();
      document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
    });

    // Hero interactions
    el.heroPrevBtn.addEventListener("click", () => stepHero(-1));
    el.heroNextBtn.addEventListener("click", () => stepHero(1));
    el.featuredImageBtn.addEventListener("click", () => {
      const item = FEATURED_PHOTOS[state.heroIndex];
      if (item) openLightboxById(item.id);
    });
    el.startSlideshowBtn.addEventListener("click", () => openLightbox(0, true));

    // Toolbar utilities
    el.favoritesFilterBtn.addEventListener("click", () => {
      state.favoritesOnly = !state.favoritesOnly;
      renderGallery();
      if (state.favoritesOnly && state.favorites.size === 0) {
        showToast("No saved favorites yet — click ♥ on any image");
      }
    });

    el.shuffleBtn.addEventListener("click", shuffleGallery);
    el.viewGridBtn.addEventListener("click", () => setViewMode("grid"));
    el.viewMasonryBtn.addEventListener("click", () => setViewMode("masonry"));

    // Filter tabs (event delegation)
    el.filterTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      selectCategory(btn.dataset.category, false);
    });

    // Search input
    const debouncedSearch = debounce(() => {
      renderGallery();
    }, 100);

    el.searchInput.addEventListener("input", () => {
      state.search = el.searchInput.value;
      el.searchClearBtn.hidden = state.search.length === 0;
      debouncedSearch();
    });

    el.searchClearBtn.addEventListener("click", () => {
      state.search = "";
      el.searchInput.value = "";
      el.searchClearBtn.hidden = true;
      renderGallery();
      el.searchInput.focus();
    });

    // Sort select
    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      renderGallery();
    });

    // Gallery grid delegation
    el.galleryGrid.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-id]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(favBtn.dataset.favId);
        return;
      }

      const catBtn = e.target.closest(".card-category-tag[data-category]");
      if (catBtn) {
        e.stopPropagation();
        selectCategory(catBtn.dataset.category, false);
        return;
      }

      const openBtn = e.target.closest("[data-open-index]");
      if (openBtn) {
        openLightbox(Number(openBtn.dataset.openIndex), false);
      }
    });

    // Empty state reset
    el.resetFiltersBtn.addEventListener("click", resetFilters);

    // Bottom grid navigation buttons
    el.galleryPrevBtn.addEventListener("click", () => {
      if (state.filtered.length > 0) openLightbox(state.filtered.length - 1, false);
    });
    el.galleryNextBtn.addEventListener("click", () => {
      if (state.filtered.length > 0) openLightbox(0, false);
    });
    el.openFirstBtn.addEventListener("click", () => openLightbox(0, false));

    // Collections & footer category jumps
    el.collectionsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-category]");
      if (card) selectCategory(card.dataset.category, true);
    });

    el.viewAllCollectionsBtn.addEventListener("click", () => selectCategory("All", true));

    el.footerCategoryLinks.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (btn) selectCategory(btn.dataset.category, true);
    });

    el.backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Lightbox controls
    el.lbCloseBtn.addEventListener("click", closeLightbox);
    el.lightboxBackdrop.addEventListener("click", closeLightbox);
    el.lbPrevBtn.addEventListener("click", previousImage);
    el.lbNextBtn.addEventListener("click", nextImage);
    el.lbPrevBtn.addEventListener("mouseenter", preloadAdjacent);
    el.lbNextBtn.addEventListener("mouseenter", preloadAdjacent);
    el.lbPrevBtn.addEventListener("focus", preloadAdjacent);
    el.lbNextBtn.addEventListener("focus", preloadAdjacent);
    el.lbSlideshowBtn.addEventListener("click", toggleSlideshow);
    el.lbZoomBtn.addEventListener("click", toggleZoom);
    el.lbInfoBtn.addEventListener("click", toggleInfoPanel);
    el.lbShareBtn.addEventListener("click", copyShareLink);
    el.lbDownloadBtn.addEventListener("click", () => {
      const photo = state.filtered[state.lightboxIndex];
      if (photo) showToast(`Downloading “${photo.title}”`);
    });

    el.lbFavoriteBtn.addEventListener("click", () => {
      const photo = state.filtered[state.lightboxIndex];
      if (photo) toggleFavorite(photo.id);
    });

    // Click image to toggle zoom & pan with cursor
    el.lbImgWrap.addEventListener("click", (e) => {
      if (e.target === el.lbImage || e.target === el.lbImgWrap) {
        toggleZoom();
      }
    });

    el.lbImgWrap.addEventListener("mousemove", (e) => {
      if (!state.zoomed) return;
      const rect = el.lbImgWrap.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.lbImage.style.transformOrigin = `${x}% ${y}%`;
    });

    // Thumbnail filmstrip navigation
    el.lbThumbs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-thumb-index]");
      if (!btn) return;
      const nextIdx = Number(btn.dataset.thumbIndex);
      if (nextIdx === state.lightboxIndex) return;
      resetZoom();
      state.lightboxIndex = nextIdx;
      updateLightboxContent();
      if (state.isPlaying) restartSlideshowProgress();
    });

    // Click tag inside info panel to search by that tag
    el.lbInfoTags.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tag]");
      if (!btn) return;
      const tag = btn.dataset.tag;
      closeLightbox();
      state.category = "All";
      state.favoritesOnly = false;
      state.search = tag;
      el.searchInput.value = tag;
      el.searchClearBtn.hidden = false;
      renderGallery();
      document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
      showToast(`Filtered by tag #${tag}`);
    });

    // Touch swipe inside lightbox stage
    let touchStartX = 0;
    let touchStartY = 0;
    el.lightboxStage.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || state.zoomed) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    el.lightboxStage.addEventListener("touchend", (e) => {
      if (e.changedTouches.length !== 1 || state.zoomed) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          nextImage();
        } else {
          previousImage();
        }
      }
    }, { passive: true });

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const activeTag = document.activeElement?.tagName;
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";

      if (e.key === "Escape") {
        if (!el.shortcutsModal.hidden) {
          closeShortcutsModal();
          return;
        }
        if (state.lightboxOpen) {
          closeLightbox();
          return;
        }
        closeMobileNav();
        return;
      }

      if (state.lightboxOpen) {
        switch (e.key) {
          case "ArrowLeft":
            e.preventDefault();
            previousImage();
            break;
          case "ArrowRight":
            e.preventDefault();
            nextImage();
            break;
          case " ":
            e.preventDefault();
            toggleSlideshow();
            break;
          case "z":
          case "Z":
            toggleZoom();
            break;
          case "f":
          case "F": {
            const photo = state.filtered[state.lightboxIndex];
            if (photo) toggleFavorite(photo.id);
            break;
          }
          case "i":
          case "I":
            toggleInfoPanel();
            break;
          case "?":
            openShortcutsModal();
            break;
          default:
            break;
        }
        return;
      }

      if (isTyping) return;

      if (e.key === "/") {
        e.preventDefault();
        el.searchInput.focus();
        el.searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (e.key === "?") {
        e.preventDefault();
        openShortcutsModal();
      }
    });

    // Retry transiently failed image loads cleanly
    document.addEventListener("error", (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      const rawSrc = img.getAttribute("src");
      if (!rawSrc || rawSrc.startsWith("data:")) return;
      const retries = Number(img.dataset.retryCount || "0");
      if (retries >= 2) return;
      img.dataset.retryCount = String(retries + 1);
      const baseSrc = rawSrc.split("?")[0];
      const delay = retries === 0 ? 300 : 900;
      setTimeout(() => {
        img.src = `${baseSrc}?retry=${retries + 1}`;
      }, delay);
    }, true);
  }

  /* --------------------------------------------------------------------------
     Initialization
     -------------------------------------------------------------------------- */

  function init() {
    initTheme();
    bindEvents();
    renderHeroFeatured(false);
    renderCollections();
    renderFooterCategories();
    renderGallery();

    // Open direct hash link if present (e.g. #misty-pine-ridge)
    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (hashId && PHOTOS.some((p) => p.id === hashId)) {
      openLightboxById(hashId);
    }
  }

  init();
})();
