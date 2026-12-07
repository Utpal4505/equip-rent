/**
 * EquipRent — Equipment Rental Management System
 * Pure Client-Side Application (HTML5 / CSS3 / ES6 / LocalStorage)
 * Designed for reliable presentation across all browsers and file:// protocol.
 */

// Storage Keys
const STORAGE = {
  users: "equiprent_users",
  equipment: "equiprent_equipment",
  bookings: "equiprent_bookings",
  session: "equiprent_session",
  theme: "equiprent_theme",
  logs: "equiprent_logs"
};

// Seed Data with High-Resolution Curated Gear Photography
const seedEquipment = [
  {
    id: "EQ001",
    name: "Sony Alpha 7 IV Camera",
    category: "Camera",
    price: 1500,
    status: "Available",
    condition: "Excellent",
    stock: 3,
    icon: "📷",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    description: "33MP Full-frame mirrorless camera for 4K 60p video and professional high-resolution photography."
  },
  {
    id: "EQ002",
    name: "Epson EB-X06 HD Projector",
    category: "Projector",
    price: 800,
    status: "Available",
    condition: "Good",
    stock: 2,
    icon: "📽️",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80",
    description: "3,600 lumens XGA projector ideal for classroom seminars, conferences, and auditorium screenings."
  },
  {
    id: "EQ003",
    name: "Canon EOS 90D DSLR",
    category: "Camera",
    price: 1200,
    status: "Rented",
    condition: "Excellent",
    stock: 0,
    icon: "📸",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80",
    description: "32.5MP APS-C sensor DSLR with 45-point AF, ideal for sports, cultural events, and journalism."
  },
  {
    id: "EQ004",
    name: "DJI Mavic 3 Pro Drone",
    category: "Drone",
    price: 2500,
    status: "Available",
    condition: "Excellent",
    stock: 2,
    icon: "🚁",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80",
    description: "Triple-camera system aerial drone with 43-min flight time for licensed aerial mapping & shoots."
  },
  {
    id: "EQ005",
    name: "JBL PartyBox Stage 320",
    category: "Audio",
    price: 1000,
    status: "Maintenance",
    condition: "Good",
    stock: 0,
    icon: "🔊",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
    description: "240W portable wireless sound system with dual microphone inputs for college fests and presentations."
  },
  {
    id: "EQ006",
    name: "Dell Precision 5570 Laptop",
    category: "Computer",
    price: 900,
    status: "Available",
    condition: "Excellent",
    stock: 4,
    icon: "💻",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    description: "Workstation laptop with Intel Core i7, 32GB RAM, and RTX GPU for CAD, rendering, and media editing."
  },
  {
    id: "EQ007",
    name: "Rode Wireless GO II Mic Kit",
    category: "Audio",
    price: 600,
    status: "Available",
    condition: "Excellent",
    stock: 3,
    icon: "🎙️",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
    description: "Dual-channel wireless microphone kit with onboard recording for interviews and video production."
  },
  {
    id: "EQ008",
    name: "Godox SL60W LED Video Light",
    category: "Lighting",
    price: 500,
    status: "Available",
    condition: "Good",
    stock: 2,
    icon: "💡",
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=80",
    description: "5600K daylight-balanced continuous LED video light with Bowens mount for studio portraits."
  }
];

const seedUsers = [
  { id: "U001", name: "Administrator", email: "admin@equiprent.com", password: "admin123", role: "admin" },
  { id: "U002", name: "Demo Customer", email: "user@example.com", password: "user123", role: "customer" }
];

const seedBookings = [
  {
    id: "BK849102",
    userId: "U002",
    userName: "Demo Customer",
    equipmentId: "EQ003",
    equipmentName: "Canon EOS 90D DSLR",
    quantity: 1,
    start: "2026-11-05",
    end: "2026-11-08",
    days: 4,
    totalPrice: 4800,
    purpose: "College Annual Cultural Fest stage coverage and documentary filming.",
    status: "Approved",
    createdAt: "2026-11-01"
  },
  {
    id: "BK849103",
    userId: "U002",
    userName: "Demo Customer",
    equipmentId: "EQ001",
    equipmentName: "Sony Alpha 7 IV Camera",
    quantity: 1,
    start: "2026-11-10",
    end: "2026-11-12",
    days: 3,
    totalPrice: 4500,
    purpose: "Robotics Department prototype demonstration video.",
    status: "Pending",
    createdAt: "2026-11-03"
  }
];

const seedLogs = [
  { id: "L1", text: "Depot inventory initialized with 8 equipment models", time: "Earlier today" },
  { id: "L2", text: "Approved rental request #BK849102 (Canon EOS 90D DSLR)", time: "Yesterday" },
  { id: "L3", text: "Demo Customer submitted rental request #BK849103", time: "Just now" }
];

// Robust Storage Helpers (Safely handles file:// restrictions and storage errors)
function safeLoad(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    if (!value) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
    return JSON.parse(value);
  } catch (err) {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function safeSave(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("Storage write failed:", err);
  }
}

// In-Memory State with Automatic Schema Repair & Image Migration
let equipment = safeLoad(STORAGE.equipment, seedEquipment);
equipment.forEach(item => {
  if (typeof item.stock !== "number" || isNaN(item.stock)) {
    item.stock = item.status === "Available" ? 2 : 0;
  }
  if (!item.icon) item.icon = "📦";
  if (!item.condition) item.condition = "Good";
  const seed = seedEquipment.find(s => s.id === item.id);
  if (!item.image && seed) {
    item.image = seed.image;
  }
  if (!item.image) {
    item.image = "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";
  }
});

let users = safeLoad(STORAGE.users, seedUsers);
seedUsers.forEach(seed => {
  if (!users.some(u => u.email.toLowerCase() === seed.email.toLowerCase())) {
    users.push(JSON.parse(JSON.stringify(seed)));
  }
});

let bookings = safeLoad(STORAGE.bookings, seedBookings);
bookings.forEach(b => {
  if (!b.days) b.days = 1;
  if (typeof b.totalPrice !== "number") b.totalPrice = 0;
  if (!b.quantity) b.quantity = 1;
});

let session = null;
try {
  session = JSON.parse(localStorage.getItem(STORAGE.session) || "null");
} catch {
  session = null;
}

let logs = safeLoad(STORAGE.logs, seedLogs);

// Global DOM Helpers
const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");

// Security: Comprehensive HTML entity escaping to eliminate XSS
function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, m => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[m]));
}

// Security: Safe Image URL Validator (blocks javascript: and malformed links)
function sanitizeImageUrl(url) {
  if (!url || typeof url !== "string") {
    return "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";
  }
  const clean = url.trim();
  if (/^https?:\/\//i.test(clean) || /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,/i.test(clean)) {
    return clean;
  }
  return "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";
}

// Security: Active session resolution with 24-hour expiration
function currentUser() {
  if (!session || !session.userId) return null;
  if (session.createdAt && (Date.now() - session.createdAt > 24 * 60 * 60 * 1000)) {
    session = null;
    try { localStorage.removeItem(STORAGE.session); } catch {}
    return null;
  }
  return users.find(u => u.id === session.userId) || null;
}

// Security: RBAC Authorization Guards
function requireAdmin() {
  const user = currentUser();
  if (!user || user.role !== "admin") {
    showToast("Access Denied: Administrator role required.", "error");
    return false;
  }
  return true;
}

function requireCustomer() {
  const user = currentUser();
  if (!user) {
    showToast("Please sign in before requesting equipment.", "error");
    showPage("login");
    return false;
  }
  if (user.role !== "customer") {
    showToast("Only customer accounts can submit rental requests.", "info");
    return false;
  }
  return true;
}

// Security: Client-Side SHA-256 Password Hash
async function hashPassword(plainText) {
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(plainText + "_equiprent_salt_csc326");
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");
  } catch (err) {
    let hash = 0;
    const str = plainText + "_csc326";
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return "h_" + Math.abs(hash).toString(16);
  }
}

// Check if return date passed (time to sound the alarm!)
function isBookingOverdue(b) {
  if (b.status !== "Approved") return false;
  const today = new Date().toISOString().split("T")[0];
  return b.end < today;
}

function renderBookingStatusBadge(b) {
  const overdue = isBookingOverdue(b);
  let html = `<span class="status ${(b.status || 'pending').toLowerCase()}">${escapeHtml(b.status)}</span>`;
  if (overdue) {
    html += ` <span class="status overdue" title="Return deadline missed! Lab custodian is searching.">⚠️ Overdue</span>`;
  }
  return html;
}

// Activity Logging
function logActivity(text) {
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  logs.unshift({ id: "L" + Date.now(), text, time });
  if (logs.length > 30) logs.pop();
  safeSave(STORAGE.logs, logs);
  renderLogs();
}

function renderLogs() {
  const container = $("auditLogList");
  if (!container) return;
  if (!logs.length) {
    container.innerHTML = `<p class="muted" style="text-align:center; padding: 14px; margin: 0; font-size: 13px;">No recent activity logged. It is suspiciously quiet in the depot!</p>`;
    return;
  }
  container.innerHTML = logs.map(l => `
    <div class="audit-log-item">
      <span>${escapeHtml(l.text)}</span>
      <span class="log-time">${escapeHtml(l.time)}</span>
    </div>
  `).join("");
}

// Toast Notifications
function showToast(message, type = "info") {
  const container = $("toastContainer");
  if (!container) return;

  const icons = { success: "✓", error: "✕", info: "ℹ" };
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || "ℹ"}</span>
    <span class="toast-content">${escapeHtml(message)}</span>
    <button class="toast-close" aria-label="Dismiss">&times;</button>
  `;

  const removeToast = () => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    setTimeout(() => { try { toast.remove(); } catch {} }, 200);
  };

  const closeBtn = toast.querySelector(".toast-close");
  if (closeBtn) closeBtn.onclick = removeToast;
  container.appendChild(toast);
  setTimeout(removeToast, 3500);
}

// Theme Management (Light & Dark Mode)
function updateThemeUI(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const icon = $("themeToggleIcon");
  const text = $("themeToggleText");
  if (icon && text) {
    if (theme === "dark") {
      icon.textContent = "☀️";
      text.textContent = "Light";
    } else {
      icon.textContent = "🌙";
      text.textContent = "Dark";
    }
  }
}

function initTheme() {
  let savedTheme = "default";
  try {
    savedTheme = localStorage.getItem(STORAGE.theme);
    if (!savedTheme) {
      savedTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "default";
    }
  } catch {}

  updateThemeUI(savedTheme);

  const btn = $("themeToggleBtn");
  if (btn) {
    btn.onclick = () => {
      const current = document.documentElement.getAttribute("data-theme") || "default";
      const next = current === "dark" ? "default" : "dark";
      updateThemeUI(next);
      safeSave(STORAGE.theme, next);
      // showToast(next === "dark" ? "🌙 Dark mode activated." : "☀️ Light mode activated.", "info");
    };
  }
}

// Page Router (Safely handles file:// and http:// protocols)
function showPage(pageId, preSelectedEquipmentId = null) {
  const target = $(pageId) || $("home");
  if (!target) return;

  // Toggle active class on pages
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  target.classList.add("active");

  // Highlight navigation links
  document.querySelectorAll("#mainNav a").forEach(link => {
    if (link.getAttribute("data-page") === target.id) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Safe History State replacement (won't crash on file:// in Chrome/Edge)
  try {
    if (location.hash !== "#" + target.id) {
      history.replaceState(null, "", "#" + target.id);
    }
  } catch (err) {
    // Silently ignore browser file:// restrictions
  }

  try {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch {}

  renderAll();

  // If redirected with equipment ID preselected
  if (target.id === "booking" && preSelectedEquipmentId) {
    const bookingSelect = $("bookingEquipment");
    if (bookingSelect) {
      bookingSelect.value = preSelectedEquipmentId;
      updateBookingEstimate();
    }
  }
}

// Auth State Rendering
function updateAuth() {
  const area = $("authArea");
  if (!area) return;
  const user = currentUser();

  if (user) {
    area.innerHTML = `
      <span class="user-pill">
        <span>👤 ${escapeHtml(user.name)}</span>
        <span class="role-tag">${escapeHtml(user.role)}</span>
      </span>
      <button class="logout-btn" id="logoutBtn">Sign Out</button>
    `;
    const logoutBtn = $("logoutBtn");
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        session = null;
        try { localStorage.removeItem(STORAGE.session); } catch {}
        showToast("Signed out successfully.", "info");
        showPage("home");
      };
    }
  } else {
    area.innerHTML = `
      <a class="btn secondary small" href="#login" data-page="login">Sign In</a>
      <a class="btn primary small" href="#register" data-page="register">Register</a>
    `;
  }
}

// Equipment Catalog Rendering
function renderEquipment() {
  const grid = $("equipmentGrid");
  if (!grid) return;

  const searchEl = $("searchInput");
  const catEl = $("categoryFilter");
  const statusEl = $("statusFilter");
  const sortEl = $("sortFilter");

  const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
  const cat = catEl ? catEl.value : "all";
  const status = statusEl ? statusEl.value : "all";
  const sort = sortEl ? sortEl.value : "default";

  let list = equipment.filter(e =>
    (e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)) &&
    (cat === "all" || e.category === cat) &&
    (status === "all" || e.status === status)
  );

  if (sort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (sort === "name-asc") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon">🔍</div>
        <h3>No matching equipment found</h3>
        <p>Try clearing your filters or searching another keyword. Or check under the lab bench!</p>
      </div>`;
    return;
  }

  grid.innerHTML = list.map(e => `
    <article class="equipment-card">
      <div class="equipment-image-wrap">
        <img 
          src="${escapeHtml(sanitizeImageUrl(e.image))}" 
          alt="${escapeHtml(e.name)}" 
          class="equipment-photo" 
          loading="lazy"
          onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80';"
        />
        <span class="status ${(e.status || 'available').toLowerCase()} floating-status-badge">${escapeHtml(e.status)}</span>
        <span class="floating-stock-badge">${e.stock > 0 ? `${e.stock} left` : 'Out of stock'}</span>
      </div>
      <div class="equipment-body">
        <div class="badge-row">
          <span class="category-tag">${escapeHtml(e.category)}</span>
          <span class="condition-tag">${escapeHtml(e.condition || 'Good')}</span>
        </div>
        <h3>${escapeHtml(e.name)}</h3>
        <p class="description-text">${escapeHtml(e.description)}</p>
        <div class="equipment-footer">
          <p class="price">${money(e.price)} <small>/ day</small></p>
          ${e.status === "Available" && e.stock > 0 ? 
            `<button class="btn primary small" data-page="booking" data-book="${e.id}" onclick="handleBookItem('${e.id}')">Request Item</button>` :
            `<button class="btn secondary small" disabled>Unavailable</button>`
          }
        </div>
      </div>
    </article>
  `).join("");
}

window.handleBookItem = function(equipmentId) {
  showPage("booking", equipmentId);
};

// Category and Dropdown Options
function renderCategories() {
  const select = $("categoryFilter");
  if (select) {
    const current = select.value;
    const cats = [...new Set(equipment.map(e => e.category))].sort();
    select.innerHTML = '<option value="all">All categories</option>' +
      cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    select.value = cats.includes(current) ? current : "all";
  }

  const bookingSelect = $("bookingEquipment");
  if (bookingSelect) {
    const currentSelected = bookingSelect.value;
    const available = equipment.filter(e => e.status === "Available" && e.stock > 0);
    bookingSelect.innerHTML = '<option value="">-- Select equipment --</option>' +
      available.map(e => `<option value="${e.id}">${escapeHtml(e.name)} — ${money(e.price)}/day (${e.stock} available)</option>`).join("");
    if (currentSelected && available.some(e => e.id === currentSelected)) {
      bookingSelect.value = currentSelected;
    }
  }
}

// Home Overview Metrics
function renderHomeStats() {
  const avail = equipment.filter(e => e.status === "Available").length;
  const rented = equipment.filter(e => e.status === "Rented").length;
  const pending = bookings.filter(b => b.status === "Pending").length;

  if ($("heroAvailable")) $("heroAvailable").textContent = avail;
  if ($("heroRented")) $("heroRented").textContent = rented;
  if ($("heroPending")) $("heroPending").textContent = pending;
}

// Live Booking Calculator
function updateBookingEstimate() {
  const select = $("bookingEquipment");
  if (!select) return;

  const equipmentId = select.value;
  const item = equipment.find(e => e.id === equipmentId);
  const qtyInput = $("bookingQuantity");
  const stockNotice = $("bookingStockNotice");
  const estimateBox = $("bookingEstimateBox");
  const calcSpan = $("estimateCalc");
  const totalStrong = $("estimateTotal");

  if (!item) {
    if (stockNotice) stockNotice.textContent = "";
    if (estimateBox) estimateBox.classList.remove("highlight");
    if (calcSpan) calcSpan.textContent = "Select equipment, quantity, and dates to calculate rental tariff";
    if (totalStrong) totalStrong.textContent = "₹0";
    return;
  }

  if (qtyInput) {
    qtyInput.max = item.stock;
    let qty = parseInt(qtyInput.value) || 1;
    if (qty > item.stock) {
      qty = item.stock;
      qtyInput.value = item.stock;
    }
    if (stockNotice) stockNotice.textContent = `Available stock: ${item.stock} unit(s)`;

    const startVal = $("startDate") ? $("startDate").value : "";
    const endVal = $("endDate") ? $("endDate").value : "";

    if (startVal && endVal) {
      const start = new Date(startVal);
      const end = new Date(endVal);
      if (end >= start) {
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
        const total = days * item.price * qty;
        if (estimateBox) estimateBox.classList.add("highlight");
        if (calcSpan) calcSpan.innerHTML = `<strong>${days} day(s)</strong> × ${qty} unit(s) @ ${money(item.price)}/day`;
        if (totalStrong) totalStrong.textContent = money(total);
        return;
      }
    }
  }

  if (estimateBox) estimateBox.classList.remove("highlight");
  if (calcSpan) calcSpan.textContent = `Selected: ${escapeHtml(item.name)} (${money(item.price)}/day). Choose valid start and end dates.`;
  if (totalStrong) totalStrong.textContent = "₹0";
}

// Customer Dashboard
function renderCustomer() {
  const user = currentUser();
  const customer = $("customerDashboard");
  const admin = $("adminDashboard");
  const prompt = $("loginPrompt");

  if (!customer || !admin || !prompt) return;

  if (!user) {
    customer.classList.add("hidden");
    admin.classList.add("hidden");
    prompt.classList.remove("hidden");
    return;
  }

  prompt.classList.add("hidden");

  if (user.role === "admin") {
    customer.classList.add("hidden");
    admin.classList.remove("hidden");
    renderAdmin();
    return;
  }

  admin.classList.add("hidden");
  customer.classList.remove("hidden");

  const mine = bookings.filter(b => b.userId === user.id);
  const pendingCount = mine.filter(b => b.status === "Pending").length;
  const approvedCount = mine.filter(b => b.status === "Approved").length;
  const completedCount = mine.filter(b => b.status === "Completed").length;

  const statsContainer = $("customerStats");
  if (statsContainer) {
    statsContainer.innerHTML = [
      ["Total Bookings", mine.length],
      ["Pending Approval", pendingCount],
      ["Active / Approved", approvedCount],
      ["Completed", completedCount]
    ].map(x => `
      <div class="stat">
        <strong>${x[1]}</strong>
        <span>${x[0]}</span>
      </div>
    `).join("");
  }

  const tableBody = $("myBookingsBody");
  if (tableBody) {
    tableBody.innerHTML = mine.length ? mine.map(b => {
      const item = equipment.find(e => e.id === b.equipmentId);
      const thumb = item ? sanitizeImageUrl(item.image) : "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";
      return `
      <tr>
        <td><strong>#${escapeHtml(b.id)}</strong></td>
        <td>
          <div class="table-item-cell">
            <img src="${escapeHtml(thumb)}" class="table-thumb" alt="${escapeHtml(b.equipmentName)}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80';">
            <div>
              <strong>${escapeHtml(b.equipmentName)}</strong>
              <small class="muted" style="display:block;">Qty: ${b.quantity} unit(s)</small>
            </div>
          </div>
        </td>
        <td>${b.start} &rarr; ${b.end}</td>
        <td>${b.days || 1} day(s)</td>
        <td><strong>${money(b.totalPrice || 0)}</strong></td>
        <td>${renderBookingStatusBadge(b)}</td>
        <td>
          <div class="table-actions">
            <button class="btn small secondary" onclick="viewBookingDetails('${b.id}')">View</button>
            <button class="btn small secondary" onclick="printReceipt('${b.id}')" title="Print official rental slip">🧾 Slip</button>
          </div>
        </td>
      </tr>
      `;
    }).join("") : `
      <tr>
        <td colspan="7" style="text-align:center; padding: 30px;" class="muted">
          No bookings created yet. Browse the catalog and request an item!
        </td>
      </tr>
    `;
  }
}

// Admin Dashboard
function renderAdmin() {
  const totalEquip = equipment.length;
  const availCount = equipment.filter(e => e.status === "Available").length;
  const rentedCount = equipment.filter(e => e.status === "Rented").length;
  const totalRequests = bookings.length;

  const statsEl = $("adminStats");
  if (statsEl) {
    statsEl.innerHTML = [
      ["Total Inventory", totalEquip],
      ["Available Items", availCount],
      ["Active Rentals", rentedCount],
      ["Total Requests", totalRequests]
    ].map(x => `
      <div class="stat">
        <strong>${x[1]}</strong>
        <span>${x[0]}</span>
      </div>
    `).join("");
  }

  const eqTable = $("adminEquipmentBody");
  if (eqTable) {
    eqTable.innerHTML = equipment.map(e => `
      <tr>
        <td>
          <div class="table-item-cell">
            <img src="${escapeHtml(sanitizeImageUrl(e.image))}" class="table-thumb" alt="${escapeHtml(e.name)}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80';">
            <div>
              <strong>${escapeHtml(e.name)}</strong>
              <small class="muted" style="display:block;">${escapeHtml(e.condition || 'Good')}</small>
            </div>
          </div>
        </td>
        <td>${escapeHtml(e.category)}</td>
        <td>${money(e.price)}</td>
        <td><strong>${e.stock}</strong></td>
        <td><span class="status ${(e.status || 'available').toLowerCase()}">${escapeHtml(e.status)}</span></td>
        <td>
          <div class="table-actions">
            <button class="btn small secondary" onclick="editEquipment('${e.id}')">Edit</button>
            <button class="btn small danger" onclick="deleteEquipment('${e.id}')">Delete</button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  const bkTable = $("adminBookingsBody");
  if (bkTable) {
    bkTable.innerHTML = bookings.length ? bookings.map(b => {
      const item = equipment.find(e => e.id === b.equipmentId);
      const thumb = item ? sanitizeImageUrl(item.image) : "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";
      return `
      <tr>
        <td><strong>#${escapeHtml(b.id)}</strong></td>
        <td>
          <strong>${escapeHtml(b.userName)}</strong>
          <small class="muted" style="display:block;">ID: ${escapeHtml(b.userId)}</small>
        </td>
        <td>
          <div class="table-item-cell">
            <img src="${escapeHtml(thumb)}" class="table-thumb" alt="${escapeHtml(b.equipmentName)}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80';">
            <div>
              <strong>${escapeHtml(b.equipmentName)}</strong>
              <small class="muted" style="display:block;">${b.quantity} unit(s)</small>
            </div>
          </div>
        </td>
        <td><strong>${money(b.totalPrice || 0)}</strong></td>
        <td>${renderBookingStatusBadge(b)}</td>
        <td>
          <div class="table-actions">
            ${b.status === "Pending" ? `
              <button class="btn small success" onclick="updateBooking('${b.id}', 'Approved')">Approve</button>
              <button class="btn small danger" onclick="updateBooking('${b.id}', 'Rejected')">Reject</button>
            ` : b.status === "Approved" ? `
              <button class="btn small secondary" onclick="updateBooking('${b.id}', 'Completed')">Return/Complete</button>
              <button class="btn small secondary" onclick="printReceipt('${b.id}')" title="Print rental voucher">🧾</button>
            ` : `
              <button class="btn small secondary" onclick="viewBookingDetails('${b.id}')">Details</button>
              <button class="btn small secondary" onclick="printReceipt('${b.id}')" title="Print rental voucher">🧾</button>
            `}
          </div>
        </td>
      </tr>
      `;
    }).join("") : `
      <tr>
        <td colspan="6" style="text-align:center; padding: 30px;" class="muted">
          No rental requests submitted yet.
        </td>
      </tr>
    `;
  }
}

// Submit Booking Form
function submitBooking(ev) {
  if (ev) ev.preventDefault();
  if (!requireCustomer()) return;

  const user = currentUser();
  const equipmentId = $("bookingEquipment").value;
  const item = equipment.find(e => e.id === equipmentId);
  const qty = parseInt($("bookingQuantity").value, 10) || 1;
  const start = $("startDate").value;
  const end = $("endDate").value;
  const purpose = $("bookingPurpose").value.trim();

  if (!item || item.status !== "Available" || item.stock < 1) {
    showToast("Please choose an available equipment item.", "error");
    return;
  }

  if (qty < 1 || qty > item.stock) {
    showToast(`Requested quantity must be between 1 and ${item.stock}.`, "error");
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  if (!start || start < today) {
    showToast("Start date must be today or a future date.", "error");
    return;
  }

  if (!end || end < start) {
    showToast("End date must be on or after start date.", "error");
    return;
  }

  if (!purpose || purpose.length < 5) {
    showToast("Please provide a brief purpose (at least 5 characters).", "error");
    return;
  }

  const startDateObj = new Date(start);
  const endDateObj = new Date(end);
  const days = Math.ceil((endDateObj - startDateObj) / (1000 * 60 * 60 * 24)) + 1;
  const totalPrice = days * item.price * qty;

  const newBooking = {
    id: "BK" + Date.now().toString().slice(-6),
    userId: user.id,
    userName: user.name,
    equipmentId: item.id,
    equipmentName: item.name,
    quantity: qty,
    start,
    end,
    days,
    totalPrice,
    purpose,
    status: "Pending",
    createdAt: new Date().toISOString().split("T")[0]
  };

  bookings.unshift(newBooking);
  safeSave(STORAGE.bookings, bookings);
  logActivity(`📝 Rental request #${newBooking.id} submitted for ${item.name} (${qty}x)`);

  $("bookingForm").reset();
  updateBookingEstimate();

  showToast(`Rental request #${newBooking.id} submitted for approval!`, "success");
  showPage("dashboard");
}

// Admin Workflow Actions (Strictly Authenticated)
function updateBooking(id, status) {
  if (!requireAdmin()) return;

  const b = bookings.find(x => x.id === id);
  if (!b) return;

  b.status = status;
  const item = equipment.find(e => e.id === b.equipmentId);

  if (status === "Approved" && item) {
    item.stock = Math.max(0, item.stock - b.quantity);
    if (item.stock === 0) item.status = "Rented";
  }

  if (status === "Completed" && item) {
    item.stock += b.quantity;
    item.status = "Available";
  }

  safeSave(STORAGE.bookings, bookings);
  safeSave(STORAGE.equipment, equipment);
  const statusEmoji = status === "Approved" ? "✅" : status === "Rejected" ? "❌" : "🔄";
  logActivity(`${statusEmoji} Booking #${b.id} marked as ${status}`);
  renderAll();
  showToast(`Booking #${b.id} updated to ${status}.`, "success");
}

// Modal View Details (IDOR Protected)
function viewBookingDetails(id) {
  const user = currentUser();
  if (!user) {
    showToast("Sign in required to view rental details.", "error");
    showPage("login");
    return;
  }

  const b = bookings.find(x => x.id === id);
  if (!b) {
    showToast("Booking record not found.", "error");
    return;
  }

  // Security: IDOR Guard - Customers only see their own records
  if (user.role !== "admin" && b.userId !== user.id) {
    showToast("Access Denied: You cannot view another customer's booking.", "error");
    return;
  }

  openModal(`
    <h2>Rental Request &mdash; #${escapeHtml(b.id)}</h2>
    <div class="booking-detail-list">
      <div class="detail-item">
        <span>Status</span>
        <strong class="status ${(b.status || 'pending').toLowerCase()}">${escapeHtml(b.status)}</strong>
      </div>
      <div class="detail-item">
        <span>Customer Name</span>
        <strong>${escapeHtml(b.userName)}</strong>
      </div>
      <div class="detail-item">
        <span>Equipment</span>
        <strong>${escapeHtml(b.equipmentName)}</strong>
      </div>
      <div class="detail-item">
        <span>Quantity</span>
        <strong>${b.quantity} unit(s)</strong>
      </div>
      <div class="detail-item">
        <span>Dates</span>
        <strong>${b.start} &rarr; ${b.end}</strong>
      </div>
      <div class="detail-item">
        <span>Total Tariff</span>
        <strong>${b.days || 1} day(s) &bull; ${money(b.totalPrice || 0)}</strong>
      </div>
    </div>
    <div style="background: var(--bg-surface-alt); padding: 14px; border-radius: 8px; margin-top: 10px;">
      <span style="font-size: 11px; text-transform: uppercase; font-weight: 700; color: var(--text-muted);">Purpose</span>
      <p style="margin: 6px 0 0; font-size: 14px;">${escapeHtml(b.purpose)}</p>
    </div>
    <div style="margin-top: 20px; display: flex; justify-content: flex-end; gap: 8px;">
      <button class="btn secondary" onclick="closeModal()">Close</button>
      <button class="btn primary" onclick="printReceipt('${b.id}')">🧾 View Official Slip</button>
    </div>
  `);
}

// Printable Rental Voucher / Receipt Modal (IDOR Protected)
function printReceipt(id) {
  const user = currentUser();
  if (!user) {
    showToast("Sign in required to view vouchers.", "error");
    showPage("login");
    return;
  }

  const b = bookings.find(x => x.id === id);
  if (!b) {
    showToast("Booking record not found.", "error");
    return;
  }

  // Security: IDOR Guard - Customers only print their own vouchers
  if (user.role !== "admin" && b.userId !== user.id) {
    showToast("Access Denied: You cannot view another customer's voucher.", "error");
    return;
  }

  const overdue = isBookingOverdue(b);
  const stampClass = (b.status || "pending").toLowerCase();
  const stampText = b.status === "Approved" ? (overdue ? "OVERDUE - RETURN REQUIRED" : "APPROVED - READY FOR DISPATCH")
    : b.status === "Completed" ? "COMPLETED - RETURN VERIFIED"
    : b.status === "Rejected" ? "REJECTED"
    : "PROVISIONAL REQUEST";

  openModal(`
    <div class="printable-receipt">
      <div class="receipt-header">
        <span class="eyebrow" style="margin-bottom: 2px;">OFFICIAL RENTAL SLIP</span>
        <h3>EquipRent Central Depot</h3>
        <p>Department of Computer Science &amp; Media Labs &bull; Issue Date: ${b.createdAt || new Date().toISOString().split("T")[0]}</p>
      </div>

      <div class="receipt-barcode">
        <div class="barcode-lines"></div>
        <div class="barcode-text">*${escapeHtml(b.id)}*</div>
      </div>

      <div style="text-align: center;">
        <span class="receipt-stamp ${stampClass}">${stampText}</span>
      </div>

      <div class="receipt-grid">
        <div class="receipt-field">
          <span>Booking Reference</span>
          <strong>#${escapeHtml(b.id)}</strong>
        </div>
        <div class="receipt-field">
          <span>Customer Name</span>
          <strong>${escapeHtml(b.userName)}</strong>
        </div>
        <div class="receipt-field">
          <span>Equipment Item</span>
          <strong>${escapeHtml(b.equipmentName)}</strong>
        </div>
        <div class="receipt-field">
          <span>Quantity Issued</span>
          <strong>${b.quantity} unit(s)</strong>
        </div>
        <div class="receipt-field">
          <span>Rental Period</span>
          <strong>${b.start} &rarr; ${b.end}</strong>
        </div>
        <div class="receipt-field">
          <span>Duration</span>
          <strong>${b.days || 1} day(s)</strong>
        </div>
      </div>

      <div class="receipt-total-banner">
        <span>Total Rental Tariff</span>
        <strong>${money(b.totalPrice || 0)}</strong>
      </div>

      <div style="background: var(--bg-surface-alt); padding: 10px 14px; border-radius: 6px; margin-bottom: 14px; font-size: 12px;">
        <span style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Purpose / Event</span>
        <p style="margin: 4px 0 0; color: var(--text-main);">${escapeHtml(b.purpose)}</p>
      </div>

      <div class="receipt-footer-terms">
        <strong>Terms &amp; Conditions:</strong> Handle gear like it's your own phone with no screen protector. 
        Any unapproved drop-tests will void your grade or deposit. Return on or before the due date or the lab custodian will summon you.
      </div>
    </div>

    <div style="margin-top: 18px; display: flex; justify-content: flex-end; gap: 10px;" class="no-print">
      <button class="btn secondary" onclick="closeModal()">Close</button>
      <button class="btn primary" onclick="window.print()">🖨️ Print Slip / PDF</button>
    </div>
  `);
}

// Equipment CRUD: Add (Admin Only)
function addEquipment() {
  if (!requireAdmin()) return;

  openModal(`
    <h2>Add New Equipment</h2>
    <form id="addEquipmentForm">
      <label>Equipment Name
        <input id="newName" placeholder="e.g. Sony Alpha 7 IV" required>
      </label>
      <label>Photo Image URL (https://)
        <input id="newImage" type="url" placeholder="https://images.unsplash.com/..." value="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80" required>
      </label>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <label>Category
          <input id="newCategory" placeholder="e.g. Camera, Audio, Drone" required>
        </label>
        <label>Daily Tariff (₹)
          <input id="newPrice" type="number" min="1" placeholder="1200" required>
        </label>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <label>Inventory Stock
          <input id="newStock" type="number" min="1" value="2" required>
        </label>
        <label>Condition
          <select id="newCondition">
            <option>Excellent</option>
            <option>Good</option>
            <option>Fair</option>
          </select>
        </label>
      </div>
      <label>Status
        <select id="newStatus">
          <option value="Available">Available</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </label>
      <label>Description
        <textarea id="newDescription" rows="3" placeholder="Brief technical specifications..." required></textarea>
      </label>
      <button class="btn primary full" type="submit">Save Equipment to Inventory</button>
    </form>
  `);

  $("addEquipmentForm").onsubmit = e => {
    e.preventDefault();
    if (!requireAdmin()) return;

    const name = $("newName").value.trim();
    const category = $("newCategory").value.trim();
    const price = Number($("newPrice").value);
    const stock = parseInt($("newStock").value, 10);
    const imageUrl = sanitizeImageUrl($("newImage").value);

    if (name.length < 2) {
      showToast("Equipment name must be at least 2 characters.", "error");
      return;
    }
    if (!price || price <= 0 || isNaN(price)) {
      showToast("Please enter a valid daily tariff greater than 0.", "error");
      return;
    }
    if (isNaN(stock) || stock < 0) {
      showToast("Stock quantity cannot be negative.", "error");
      return;
    }

    const newItem = {
      id: "EQ" + String(Date.now()).slice(-5),
      name,
      category,
      price,
      stock,
      status: $("newStatus").value,
      condition: $("newCondition").value,
      image: imageUrl,
      icon: "📦",
      description: $("newDescription").value.trim() || "Professional rental equipment item."
    };

    equipment.unshift(newItem);
    safeSave(STORAGE.equipment, equipment);
    logActivity(`📦 Added "${newItem.name}" to inventory (${newItem.stock} units)`);
    closeModal();
    renderAll();
    showToast(`Added "${newItem.name}" to inventory.`, "success");
  };
}

// Equipment CRUD: Edit (Admin Only)
function editEquipment(id) {
  if (!requireAdmin()) return;

  const e = equipment.find(x => x.id === id);
  if (!e) return;

  openModal(`
    <h2>Edit Equipment &mdash; ${escapeHtml(e.name)}</h2>
    <form id="editForm">
      <label>Equipment Name
        <input id="editName" value="${escapeHtml(e.name)}" required>
      </label>
      <label>Photo Image URL (https://)
        <input id="editImage" type="url" value="${escapeHtml(e.image || '')}" required>
      </label>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <label>Category
          <input id="editCategory" value="${escapeHtml(e.category)}" required>
        </label>
        <label>Price/day (₹)
          <input id="editPrice" type="number" value="${e.price}" min="1" required>
        </label>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <label>Total Stock
          <input id="editStock" type="number" value="${e.stock}" min="0" required>
        </label>
        <label>Status
          <select id="editStatus">
            <option value="Available">Available</option>
            <option value="Rented">Rented</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </label>
      </div>
      <label>Condition
        <select id="editCondition">
          <option ${e.condition === 'Excellent' ? 'selected' : ''}>Excellent</option>
          <option ${e.condition === 'Good' ? 'selected' : ''}>Good</option>
          <option ${e.condition === 'Fair' ? 'selected' : ''}>Fair</option>
        </select>
      </label>
      <label>Description
        <textarea id="editDescription" rows="3" required>${escapeHtml(e.description)}</textarea>
      </label>
      <button class="btn primary full" type="submit">Save Changes</button>
    </form>
  `);

  $("editStatus").value = e.status;

  $("editForm").onsubmit = ev => {
    ev.preventDefault();
    if (!requireAdmin()) return;

    const name = $("editName").value.trim();
    const category = $("editCategory").value.trim();
    const price = Number($("editPrice").value);
    const stock = parseInt($("editStock").value, 10);
    const imageUrl = sanitizeImageUrl($("editImage").value);

    if (name.length < 2) {
      showToast("Equipment name must be at least 2 characters.", "error");
      return;
    }
    if (!price || price <= 0 || isNaN(price)) {
      showToast("Please enter a valid daily tariff.", "error");
      return;
    }
    if (isNaN(stock) || stock < 0) {
      showToast("Stock cannot be negative.", "error");
      return;
    }

    e.name = name;
    e.category = category;
    e.price = price;
    e.stock = stock;
    e.status = $("editStatus").value;
    e.condition = $("editCondition").value;
    e.image = imageUrl;
    e.description = $("editDescription").value.trim();

    safeSave(STORAGE.equipment, equipment);
    logActivity(`✏️ Updated specs/stock for "${e.name}"`);
    closeModal();
    renderAll();
    showToast(`Updated "${e.name}" successfully.`, "success");
  };
}

// Equipment CRUD: Delete (Admin Only)
function deleteEquipment(id) {
  if (!requireAdmin()) return;

  const e = equipment.find(x => x.id === id);
  if (!e) return;

  const hasActiveBooking = bookings.some(b => b.equipmentId === id && ["Pending", "Approved"].includes(b.status));
  if (hasActiveBooking) {
    showToast("Cannot delete: This equipment has active bookings in progress.", "error");
    return;
  }

  if (confirm(`Are you sure you want to delete "${e.name}" from inventory? Once deleted, you can't Ctrl+Z hardware in real life!`)) {
    equipment = equipment.filter(x => x.id !== id);
    safeSave(STORAGE.equipment, equipment);
    logActivity(`🗑️ Deleted "${e.name}" from inventory`);
    renderAll();
    showToast(`Removed "${e.name}" from inventory.`, "info");
  }
}

// Modal Helpers
function openModal(html) {
  const content = $("modalContent");
  const modal = $("modal");
  if (!content || !modal) return;
  content.innerHTML = html;
  modal.classList.remove("hidden");
  try { document.body.style.overflow = "hidden"; } catch {}
}

function closeModal() {
  const modal = $("modal");
  if (!modal) return;
  modal.classList.add("hidden");
  try { document.body.style.overflow = "auto"; } catch {}
}

// Master Render Function
function renderAll() {
  updateAuth();
  renderCategories();
  renderEquipment();
  renderHomeStats();
  renderCustomer();
  renderLogs();
}

// Reset Demo Data
function resetDemoData() {
  if (confirm("Reset all equipment, users, and bookings back to clean presentation state? (Useful if you tested a bit too aggressively!)")) {
    try {
      localStorage.removeItem(STORAGE.equipment);
      localStorage.removeItem(STORAGE.users);
      localStorage.removeItem(STORAGE.bookings);
      localStorage.removeItem(STORAGE.session);
      localStorage.removeItem(STORAGE.logs);
    } catch {}

    equipment = JSON.parse(JSON.stringify(seedEquipment));
    users = JSON.parse(JSON.stringify(seedUsers));
    bookings = JSON.parse(JSON.stringify(seedBookings));
    logs = JSON.parse(JSON.stringify(seedLogs));
    session = null;

    renderAll();
    showToast("Demo data reset to clean initial state!", "success");
    showPage("home");
  }
}

// Dedicated Authentication Function with SHA-256 Hash Verification
async function authenticate(email, password, role) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const user = users.find(u => u.email.toLowerCase() === cleanEmail && u.role === role);

  if (!user) {
    showToast("Invalid email, password, or role selected.", "error");
    return false;
  }

  const hashedInput = await hashPassword(password);
  const isValid = (user.password === password) || (user.password === hashedInput);

  if (!isValid) {
    showToast("Invalid email, password, or role selected.", "error");
    return false;
  }

  // Automatic migration: hash password in storage
  if (user.password === password) {
    user.password = hashedInput;
    safeSave(STORAGE.users, users);
  }

  session = { 
    userId: user.id,
    token: "sess_" + Math.random().toString(36).substring(2) + Date.now().toString(36),
    createdAt: Date.now()
  };
  safeSave(STORAGE.session, session);
  showToast(`Welcome back, ${user.name}! (${user.role})`, "success");
  showPage("dashboard");
  return true;
}

// Application Event Listeners
function initEvents() {
  // Global Event Delegation for all data-page links and buttons
  document.addEventListener("click", ev => {
    const trigger = ev.target.closest("[data-page]");
    if (trigger) {
      const page = trigger.getAttribute("data-page");
      const bookId = trigger.getAttribute("data-book");
      if (page) {
        ev.preventDefault();
        showPage(page, bookId);
      }
    }
  });

  // Search & Filter Listeners
  if ($("searchInput")) $("searchInput").addEventListener("input", renderEquipment);
  if ($("categoryFilter")) $("categoryFilter").addEventListener("change", renderEquipment);
  if ($("statusFilter")) $("statusFilter").addEventListener("change", renderEquipment);
  if ($("sortFilter")) $("sortFilter").addEventListener("change", renderEquipment);

  // Forms
  if ($("bookingForm")) $("bookingForm").addEventListener("submit", submitBooking);
  if ($("addEquipmentBtn")) $("addEquipmentBtn").addEventListener("click", addEquipment);
  if ($("resetDemoBtn")) $("resetDemoBtn").addEventListener("click", resetDemoData);
  if ($("loginPromptBtn")) $("loginPromptBtn").addEventListener("click", () => showPage("login"));
  if ($("clearLogsBtn")) {
    $("clearLogsBtn").addEventListener("click", () => {
      logs = [];
      safeSave(STORAGE.logs, logs);
      renderLogs();
      showToast("Activity history cleared. Fresh slate!", "info");
    });
  }

  // Date Logic
  const today = new Date().toISOString().split("T")[0];
  const startInput = $("startDate");
  const endInput = $("endDate");
  if (startInput && endInput) {
    startInput.min = today;
    endInput.min = today;

    startInput.addEventListener("change", () => {
      endInput.min = startInput.value;
      if (endInput.value && endInput.value < startInput.value) {
        endInput.value = startInput.value;
      }
      updateBookingEstimate();
    });

    endInput.addEventListener("change", updateBookingEstimate);
  }

  if ($("bookingEquipment")) $("bookingEquipment").addEventListener("change", updateBookingEstimate);
  if ($("bookingQuantity")) $("bookingQuantity").addEventListener("input", updateBookingEstimate);

  // Modal Dismissal
  if ($("modalClose")) $("modalClose").addEventListener("click", closeModal);
  if ($("modal")) {
    $("modal").addEventListener("click", e => {
      if (e.target === $("modal")) closeModal();
    });
  }
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && $("modal") && !$("modal").classList.contains("hidden")) {
      closeModal();
    }
  });

  // Login Form
  if ($("loginForm")) {
    $("loginForm").addEventListener("submit", e => {
      e.preventDefault();
      authenticate($("loginEmail").value, $("loginPassword").value, $("loginRole").value);
    });
  }

  // Quick Demo Login Buttons (One-Click)
  if ($("quickAdminBtn")) {
    $("quickAdminBtn").addEventListener("click", () => {
      $("loginEmail").value = "admin@equiprent.com";
      $("loginPassword").value = "admin123";
      $("loginRole").value = "admin";
      authenticate("admin@equiprent.com", "admin123", "admin");
    });
  }

  if ($("quickUserBtn")) {
    $("quickUserBtn").addEventListener("click", () => {
      $("loginEmail").value = "user@example.com";
      $("loginPassword").value = "user123";
      $("loginRole").value = "customer";
      authenticate("user@example.com", "user123", "customer");
    });
  }

  // Registration Form
  if ($("registerForm")) {
    $("registerForm").addEventListener("submit", async e => {
      e.preventDefault();
      const name = $("registerName").value.trim();
      const email = $("registerEmail").value.trim().toLowerCase();
      const rawPassword = $("registerPassword").value;

      if (name.length < 2) {
        showToast("Please enter a valid full name.", "error");
        return;
      }

      if (rawPassword.length < 6) {
        showToast("Password must be at least 6 characters long.", "error");
        return;
      }

      if (users.some(u => u.email.toLowerCase() === email)) {
        showToast("An account with this email address already exists.", "error");
        return;
      }

      const hashedPassword = await hashPassword(rawPassword);

      const newUser = {
        id: "U" + Date.now().toString().slice(-7),
        name,
        email,
        password: hashedPassword,
        role: "customer"
      };

      users.push(newUser);
      safeSave(STORAGE.users, users);

      session = { 
        userId: newUser.id,
        token: "sess_" + Math.random().toString(36).substring(2) + Date.now().toString(36),
        createdAt: Date.now()
      };
      safeSave(STORAGE.session, session);

      showToast(`Account created! Welcome, ${name}.`, "success");
      showPage("dashboard");
    });
  }

  // Browser Hash Navigation
  window.addEventListener("hashchange", () => {
    const hash = (location.hash || "#home").replace("#", "");
    if ($(hash)) {
      showPage(hash);
    }
  });
}

// Global Exports
window.editEquipment = editEquipment;
window.deleteEquipment = deleteEquipment;
window.updateBooking = updateBooking;
window.viewBookingDetails = viewBookingDetails;
window.printReceipt = printReceipt;
window.closeModal = closeModal;
window.showPage = showPage;

// Application Initialization
initTheme();
initEvents();

// Initial View Trigger
const initialHash = (location.hash || "#home").replace("#", "");
showPage($(initialHash) ? initialHash : "home");
