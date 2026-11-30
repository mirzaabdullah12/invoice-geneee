# Star Cellular Wholesale - Invoice Generator

A modern, offline-first desktop invoice generator built with **Electron**, **HTML5/CSS3/JavaScript**, and **Supabase**.

Designed for wholesale businesses to generate, save, and export invoices seamlessly both online and offline.

---

## 🌟 Key Features

- **📄 High-Fidelity PDF Generation**: Exports clean, professional invoice PDFs using offline-bundled `html2pdf.js` with zero blank pages or broken styling.
- **💾 Dual-Sync Storage (Local + Cloud)**:
  - **Offline Durability**: Invoices and settings are always saved immediately to local storage on the device.
  - **Supabase Cloud Sync**: Synchronizes invoices across PCs and laptops when connected to the internet.
  - **Graceful Fallback**: Works 100% offline without network lag or failed saves.
- **📋 Invoice History & Search**:
  - View all past invoices with line item breakdowns and totals.
  - Real-time search by Invoice Number, Client, Email, or Date.
  - **Edit / Load**: Re-populate any past invoice into the form with one click.
  - **Export CSV/Excel**: Export invoice history to `.xlsx` / `.csv` using bundled `SheetJS`.
- **⚙️ Company & Wire Settings**:
  - Customize company header, addresses, payment terms, and banking/wire instructions.
  - Persistent settings stored locally and backed up to cloud.
- **📦 Universal Standalone Executable**:
  - Bundled vendor libraries (`libs/html2pdf.bundle.min.js`, `libs/xlsx.full.min.js`, `libs/supabase.js`) and embedded logos for complete offline independence.
  - Portable EXE runs without installation on any Windows PC or laptop.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mirzaabdullah12/invoice-geneee.git
   cd invoice-geneee
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the application in development mode:
   ```bash
   npm start
   ```

---

## 🔨 Building Executables

Build standalone Windows executables (Portable & NSIS Installer):

- **64-bit Portable & Installer**:
  ```bash
  npm run build64
  ```

- **32-bit Portable & Installer**:
  ```bash
  npm run build32
  ```

- **Universal (64-bit + 32-bit)**:
  ```bash
  npm run build
  ```

Generated binaries will be located in the configured output directory (`dist/`).

---

## 🔐 Default Login Credentials

- **Username**: `admin`
- **Password**: `star123`

*(Alternate login: `starcell` / `wholesale`)*

---

## 📄 License

MIT License. Developed for Star Cellular Wholesale.
