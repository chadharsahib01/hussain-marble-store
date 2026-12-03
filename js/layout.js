/* =========================================================
   HUSSAIN MARBLE FACTORY — SHARED LAYOUT, THEME & RTL ENGINE
   ========================================================= */

// 1. Apply Saved Theme Immediately to Prevent White Flash (FOUC)
(function applyInitialTheme() {
  try {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch (e) {}
})();

const SITE_CONFIG = {
  name: "HUSSAIN",
  nameGold: "MARBLE",
  sub: "Factory Since 2010",
  phone1: "0304 4847750",
  phone1Intl: "923044847750",
  phone2: "0308 4472182",
  phone2Intl: "923084472182",
  email: "info@hussainmarble.store",
  address: "Bypass Head Balloki Road, Mor Khunda, District Nankana Sahib",
  facebook: "https://www.facebook.com/HussainMarbleFactory/",
};

const NAV_ITEMS = [
  { href: "index.html", en: "Home", ur: "ہوم", key: "home" },
  {
    href: "catalog.html",
    en: "Catalog & Rates",
    ur: "کیٹلاگ اور ریٹس",
    key: "catalog",
  },
  {
    href: "bookings.html",
    en: "Online Booking",
    ur: "آن لائن بکنگ",
    key: "bookings",
  },
  {
    href: "contractors.html",
    en: "Contractors",
    ur: "ٹھیکیدار پورٹل",
    key: "contractors",
  },
  {
    href: "blog.html",
    en: "Guides & Blog",
    ur: "گائیڈز اور بلاگ",
    key: "blog",
  },
  { href: "index.html#contact", en: "Contact", ur: "رابطہ", key: "contact" },
];

function getCurrentPageKey() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("catalog")) return "catalog";
  if (path.includes("bookings")) return "bookings";
  if (path.includes("contractors")) return "contractors";
  if (path.includes("blog")) return "blog";
  return "home";
}

function renderSharedChrome() {
  const activeKey = getCurrentPageKey();
  const isUrdu = localStorage.getItem("lang") === "ur";
  if (isUrdu) document.body.classList.add("urdu");

  const currentTheme =
    document.documentElement.getAttribute("data-theme") || "light";
  const themeIcon = currentTheme === "dark" ? "fa-sun" : "fa-moon";
  const langLabel = isUrdu ? "English" : "اردو";

  const navLinksHTML = NAV_ITEMS.map(
    (item) => `
    <a href="${item.href}" class="${item.key === activeKey ? "active" : ""}" data-en="${item.en}" data-ur="${item.ur}">
      ${isUrdu ? item.ur : item.en}
    </a>
  `,
  ).join("");

  // Inject Top Bar + Header
  const headerMount = document.getElementById("shared-header");
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="top-bar">
        <div class="container">
          <div class="top-bar-left">
            <span><i class="fas fa-phone"></i> <a href="tel:+${SITE_CONFIG.phone1Intl}" dir="ltr">${SITE_CONFIG.phone1}</a></span>
            <span><i class="fas fa-envelope"></i> <span dir="ltr">${SITE_CONFIG.email}</span></span>
            <span><i class="fas fa-map-marker-alt"></i> <span data-en="${SITE_CONFIG.address}" data-ur="بائی پاس ہیڈ بلوکی روڈ، موڑ کھنڈا، ضلع ننکانہ صاحب">${isUrdu ? "بائی پاس ہیڈ بلوکی روڈ، موڑ کھنڈا، ضلع ننکانہ صاحب" : SITE_CONFIG.address}</span></span>
          </div>
          <div class="top-bar-right">
            <a href="${SITE_CONFIG.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="https://wa.me/${SITE_CONFIG.phone1Intl}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>
      </div>

      <header class="header" id="mainHeader">
        <div class="container">
          <a href="index.html" class="logo">
            <div>
              <div>${SITE_CONFIG.name} <span class="gold">${SITE_CONFIG.nameGold}</span></div>
              <div class="logo-sub">${SITE_CONFIG.sub}</div>
            </div>
          </a>

          <nav class="nav" aria-label="Main Navigation">
            ${navLinksHTML}
          </nav>

          <div class="header-actions">
            <button class="lang-btn" onclick="toggleLanguage()" id="langBtn" aria-label="Switch Language">${langLabel}</button>
            <button class="icon-btn" onclick="toggleTheme()" id="themeBtn" aria-label="Toggle Dark Mode"><i class="fas ${themeIcon}"></i></button>
            <a href="bookings.html" class="quote-btn" data-en="Book Visit" data-ur="وزٹ بک کریں">${isUrdu ? "وزٹ بک کریں" : "Book Visit"}</a>
            <button class="menu-toggle" onclick="openMobileMenu()" aria-label="Open Mobile Menu"><i class="fas fa-bars"></i></button>
          </div>
        </div>
      </header>

      <div class="mobile-menu" id="mobileMenu">
        <div class="mobile-menu-header">
          <div class="logo">${SITE_CONFIG.name} <span class="gold">${SITE_CONFIG.nameGold}</span></div>
          <button onclick="closeMobileMenu()" style="background:none;border:none;color:var(--text);font-size:1.5rem;cursor:pointer;" aria-label="Close Menu">
            <i class="fas fa-times"></i>
          </button>
        </div>
        ${navLinksHTML}
        <a href="https://wa.me/${SITE_CONFIG.phone1Intl}?text=${encodeURIComponent("Assalam-o-Alaikum Hussain Marble Factory! Mujhe rates maloom karne hain.")}" target="_blank" rel="noopener" style="color:#25D366;">
          <i class="fab fa-whatsapp"></i> WhatsApp (${SITE_CONFIG.phone1})
        </a>
      </div>
    `;
  }

  // Inject Footer + Floating Action Buttons
  const footerMount = document.getElementById("shared-footer");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <div class="logo">${SITE_CONFIG.name} <span class="gold">${SITE_CONFIG.nameGold}</span></div>
              <p data-en="Factory-direct natural marble, granite, ceramic tiles, custom 4x4 marble medallions, and A-grade gypsum ceiling sheets in Mor Khunda, District Nankana Sahib since 2010."
                 data-ur="2010 سے موڑ کھنڈا، ضلع ننکانہ صاحب میں فیکٹری ریٹ پر قدرتی ماربل، گرینائٹ، سیرامک ٹائلز، 4x4 ماربل پھول اور اے-گریڈ جپسم سیلنگ ٹائلز کا قابلِ اعتماد مرکز۔">
                ${
                  isUrdu
                    ? "2010 سے موڑ کھنڈا، ضلع ننکانہ صاحب میں فیکٹری ریٹ پر قدرتی ماربل، گرینائٹ، سیرامک ٹائلز، 4x4 ماربل پھول اور اے-گریڈ جپسم سیلنگ ٹائلز کا قابلِ اعتماد مرکز۔"
                    : "Factory-direct natural marble, granite, ceramic tiles, custom 4x4 marble medallions, and A-grade gypsum ceiling sheets in Mor Khunda, District Nankana Sahib since 2010."
                }
              </p>
              <div class="footer-social">
                <a href="${SITE_CONFIG.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="https://wa.me/${SITE_CONFIG.phone1Intl}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                <a href="tel:+${SITE_CONFIG.phone1Intl}" aria-label="Phone"><i class="fas fa-phone"></i></a>
              </div>
            </div>

            <div class="footer-col">
              <h4>Quick Pages</h4>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="catalog.html">Full Stone &amp; Tile Catalog</a></li>
                <li><a href="bookings.html">Online Site Booking</a></li>
                <li><a href="contractors.html">Builders &amp; Contractors</a></li>
                <li><a href="blog.html">Buying Guides &amp; Blog</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Products &amp; Services</h4>
              <ul>
                <li><a href="catalog.html#marble">Natural Marble (Rs. 180/sqft)</a></li>
                <li><a href="catalog.html#granite">Granite Slabs (Rs. 250/sqft)</a></li>
                <li><a href="catalog.html#gypsum">Gypsum Ceiling (Rs. 95/sqft)</a></li>
                <li><a href="catalog.html#medallions">4x4 Marble Flower (Rs. 9,000)</a></li>
                <li><a href="bookings.html">Onsite Cutting &amp; Polishing</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Factory Contact</h4>
              <ul>
                <li><a href="tel:+${SITE_CONFIG.phone1Intl}" dir="ltr">${SITE_CONFIG.phone1}</a></li>
                <li><a href="tel:+${SITE_CONFIG.phone2Intl}" dir="ltr">${SITE_CONFIG.phone2}</a></li>
                <li><a href="mailto:${SITE_CONFIG.email}" dir="ltr">${SITE_CONFIG.email}</a></li>
                <li style="color:rgba(255,255,255,0.72);font-size:0.85rem;">Sat – Thu: 7:00 AM – 5:00 PM (Fri Closed)</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026 Hussain Marble Factory. All rights reserved.</span>
            <span>Bypass Head Balloki Road (7RX3+PX6), Mor Khunda, District Nankana Sahib</span>
          </div>
        </div>
      </footer>

      <a href="/admin/" class="fab fab-admin" title="CMS Admin Panel" aria-label="CMS Admin Panel"><i class="fas fa-cog"></i></a>
      <button class="fab fab-top" id="backToTop" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Back to Top"><i class="fas fa-arrow-up"></i></button>
      <a href="https://wa.me/${SITE_CONFIG.phone1Intl}?text=${encodeURIComponent("Assalam-o-Alaikum Hussain Marble Factory! I need a price quote.")}" target="_blank" rel="noopener" class="fab fab-whatsapp" aria-label="Chat on WhatsApp"><i class="fab fa-whatsapp"></i></a>
      <a href="tel:+${SITE_CONFIG.phone1Intl}" class="fab fab-call" aria-label="Call Factory"><i class="fas fa-phone"></i></a>
    `;
  }
}

function toggleTheme() {
  const current =
    document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  const icon = document.querySelector("#themeBtn i");
  if (icon) icon.className = next === "dark" ? "fas fa-sun" : "fas fa-moon";
}

function toggleLanguage() {
  const isUrdu = document.body.classList.toggle("urdu");
  localStorage.setItem("lang", isUrdu ? "ur" : "en");
  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = isUrdu ? "English" : "اردو";

  document.querySelectorAll("[data-en][data-ur]").forEach((el) => {
    el.textContent = isUrdu
      ? el.getAttribute("data-ur")
      : el.getAttribute("data-en");
  });
}

function openMobileMenu() {
  const m = document.getElementById("mobileMenu");
  if (m) m.classList.add("active");
}

function closeMobileMenu() {
  const m = document.getElementById("mobileMenu");
  if (m) m.classList.remove("active");
}

// Accurate Pakistan Time (Asia/Karachi) Open/Closed Factory Badge (Sat-Thu 7 AM - 5 PM, Fri Closed)
function updateFactoryStatusBadge() {
  const badge = document.getElementById("openBadge");
  if (!badge) return;
  try {
    const pkNow = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" }),
    );
    const day = pkNow.getDay(); // 5 = Friday
    const hour = pkNow.getHours();
    const isOpen = day !== 5 && hour >= 7 && hour < 17;
    badge.className = isOpen ? "open-badge" : "closed-badge";
    badge.textContent = isOpen ? "OPEN NOW" : "CLOSED";
  } catch (e) {
    badge.className = "open-badge";
    badge.textContent = "SAT–THU 7AM–5PM";
  }
}

window.addEventListener("scroll", () => {
  const header = document.getElementById("mainHeader");
  const topBtn = document.getElementById("backToTop");
  if (header) header.classList.toggle("scrolled", window.scrollY > 30);
  if (topBtn) topBtn.classList.toggle("visible", window.scrollY > 400);
});

document.addEventListener("DOMContentLoaded", () => {
  renderSharedChrome();
  updateFactoryStatusBadge();
  setInterval(updateFactoryStatusBadge, 60000);
});
