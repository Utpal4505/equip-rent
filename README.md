# EquipRent — Equipment Rental Management System

A modern, responsive, 100% client-side Web Application designed for **College Final/Semester Project Presentations**, portfolio showcases, and frontend demonstrations.

---

## 🌟 Highlights for College Viva & Demonstrations

- **Zero Setup / No Backend Needed**: Pure HTML5, CSS3, JavaScript (ES6+), and `localStorage`. Runs directly by double-clicking `index.html` or launching with VS Code Live Server.
- **🌙 1-Click Dark / Light Mode**: Instant, smooth toggle in the topbar with OLED-grade slate dark styling and clean SaaS light mode.
- **📸 Real High-Definition Gear Photography**: Replaces emojis with real curated photography, smooth zoom-on-hover, floating status pills, and dashboard thumbnails.
- **🔒 Hardened Client Security**:
  - **RBAC Role Enforcement**: Admin functions (`add`, `edit`, `delete`, `update`, `clearLogs`) strictly require verified admin role.
  - **IDOR Protection**: Customers can only view and print their own booking details and vouchers.
  - **XSS & Protocol Defense**: Strict URL sanitizers block `javascript:` pseudo-protocols, with HTML entity escaping on all user content.
  - **SHA-256 Password Hashing**: Passwords hashed with salt via Web Crypto API, with 24-hour session expiration.
- **⚡ One-Click Demo Logins**: Dedicated one-click sign-in buttons on the Login page so you never fumble typing demo credentials in front of professors or interviewers.
- **🧾 Printable Rental Slips & Vouchers**: Generates authentic official rental slips with barcode graphics, rental terms, and dynamic status stamps, with 1-click `Print / Save as PDF`.
- **⚠️ Overdue Rental Detection**: Automatic deadline checking flags late rentals with a pulsing Overdue badge so admins can track missing gear.
- **📋 Real-Time Activity Audit Trail**: Logs every approval, return, and inventory change in an interactive timeline on the admin dashboard.
- **💰 Live Tariff Calculator**: Automatically calculates duration in days, multipliers by quantity, and estimated total rent (₹) dynamically as dates and equipment are changed.
- **📦 Stock & Inventory Validation**: Prevents overbooking by locking the quantity input to available inventory units and restricting dates to present/future.
- **🔄 Reset Demo Data Button**: Located in the footer to restore clean sample data in 1 click if records get altered during testing.

---

## 👥 Demo Accounts

| Role | Email | Password | What You Can Do |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@equiprent.com` | `admin123` | Add/Edit/Delete equipment, approve/reject rental requests, view global metrics. |
| **Customer** | `user@example.com` | `user123` | Browse catalog, request rentals, view live cost estimates, track personal booking history. |

*Or simply click the **"⚡ Demo Admin"** or **"⚡ Demo Customer"** buttons on the Sign In page.*

---

## 🚀 Key Features

### 1. Equipment Catalog & Discovery
- Search equipment by title, category, or description with instant real-time filtering.
- Filter by category (`Camera`, `Projector`, `Drone`, `Audio`, `Computer`, `Lighting`).
- Filter by status (`Available`, `Rented`, `Maintenance`).
- Sort by price (Low to High / High to Low) or alphabetical order (A-Z).
- Status badges, condition tags (`Excellent`, `Good`, `Fair`), and stock level counter.

### 2. Smart Booking & Rental Engine
- **Pre-fill shortcut**: Clicking "Request Item" on any catalog card navigates to booking and pre-selects the item.
- Automatic date constraints: Start date locked to today or later; end date dynamically constrained to start date.
- Dynamic price estimator box showing calculation breakdown before submission.
- Stock validation: Quantity bounded to the available count.

### 3. Role-Based Dashboards
- **Customer Dashboard**:
  - Live metric chips: Total Bookings, Pending Approval, Active Rentals, Completed Rentals.
  - History table with booking IDs, duration, total cost, and a **"View"** modal for complete rental details.
  - **"🧾 Slip"** button on each booking to preview and print an official rental receipt voucher.
- **Admin Management Dashboard**:
  - Summary metrics: Total Inventory, Available Items, Active Rentals, Total Requests.
  - Equipment Management Table with full CRUD (Add new item, Edit details/pricing/stock, Safe delete check).
  - Rental Request Moderation with **Approve**, **Reject**, and **Complete/Return** workflows that automatically adjust inventory stock and status.
  - **System Activity & Audit Trail**: Real-time chronological timeline tracking all administrative and user operations.

### 4. Polished UI/UX & Feedback
- Sleek animated **Toast Notifications** (Success, Error, Info) replacing plain text alerts.
- Accessible modal dialogs with keyboard `Esc` listener, click-outside dismissal, and styled form controls.
- Active tab indicators in the topbar and browser hash routing (`#home`, `#equipment`, `#booking`, `#dashboard`).

---

## 💻 Tech Stack & Architecture

- **Markup**: Semantic HTML5 with ARIA accessibility roles.
- **Styling**: Vanilla CSS3 with CSS Custom Properties (Variables) for instant live theme switching.
- **Logic**: Vanilla ES6+ JavaScript (DOM Manipulation, State Management, LocalStorage persistence).
- **Icons & Imagery**: Visual emoji system with responsive flex/grid layouts.

---

## 🛠️ How to Run

1. Open this folder in your code editor (e.g., VS Code).
2. Right-click `index.html` and select **"Open with Live Server"** (or simply double-click `index.html` in your file explorer).
3. The application is ready to present!
