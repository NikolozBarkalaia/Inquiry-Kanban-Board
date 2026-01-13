# Inquiry Kanban Board

A modern **Kanban-style inquiry management board** built with **Next.js 14 (App Router)**, **React**, **TypeScript**, **Zustand**, and **shadcn/ui**.
The application supports drag & drop between phases, filtering, optimistic updates, and simulated API routes.

---

## 🚀 Setup Instructions

### 1. Prerequisites

Make sure you have the following installed:

* **Node.js** `>= 18`
* **npm** or **pnpm / yarn`

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the development server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:3000
```

---

### 4. Production build

```bash
npm run build
npm start
```

---

## 📁 Project Structure Overview

```
src/
├── app/                     # Next.js App Router
│   ├── api/inquiries/       # API routes (mock backend)
│   │   ├── [id]/route.ts    # PATCH inquiry phase
│   │   └── route.ts         # GET inquiries
│   ├── globals.css          # Global styles (Tailwind)
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
│
├── components/              # Reusable UI & feature components
│   ├── filters/
│   │   ├── FilterComponents/
│   │   │   ├── ActiveFiltersBadge.tsx
│   │   │   ├── ClientSearch.tsx
│   │   │   ├── DateRangeFilter.tsx
│   │   │   └── MinValueFilter.tsx
│   │   └── FilterPanel.tsx
│   │
│   ├── inquiry/
│   │   ├── InquiryDetailModal.tsx
│   │   └── PhaseSelect.tsx
│   │
│   ├── kanban/
│   │   ├── KanbanBoard.tsx
│   │   ├── KanbanCard.tsx
│   │   ├── KanbanColumn.tsx
│   │   └── KanbanHeader.tsx
│   │
│   └── ui/                  # shadcn/ui components
│       ├── button.tsx
│       ├── calendar.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── loader.tsx
│       ├── popover.tsx
│       └── slider.tsx
│
├── hooks/                   # Custom React hooks
│   ├── useDragAndDrop.ts
│   └── useRelativeTimeLive.ts
│
├── lib/                     # Utilities & helpers
│   ├── api.ts               # API helpers
│   ├── constants.ts         # Static constants (phases, etc.)
│   ├── debounce.ts          # Debounce utility
│   ├── delay.ts             # Artificial network delay
│   ├── formatters.ts        # Date / value formatters
│   └── utils.ts
│
├── mock/                    # Mock data
│   └── inquiries.ts
│
├── store/                   # Zustand stores
│   ├── filterStore.ts
│   └── inquiryStore.ts
│
├── types/                   # TypeScript types
│   ├── api.ts
│   ├── filters.ts
│   └── inquiry.ts
│
├── pages/                   # (Legacy - not used actively)
└── ...
```

---

## 🧠 State Management

### Zustand Stores

* **`filterStore`** – manages client name, min value, and date range filters
* **`inquiryStore`** – manages inquiries list, loading state, and optimistic updates

Zustand was chosen for:

* Minimal boilerplate
* Global state without context hell
* Excellent performance

---

## 📦 Libraries Used & Why

### Core Framework

* **Next.js 14**

  * App Router
  * API Routes
  * Server / Client Components

* **React 18**

  * Concurrent rendering
  * Hooks-based architecture

* **TypeScript**

  * Strong typing
  * Safer refactoring

---

### UI & Styling

* **Tailwind CSS**
  Utility-first styling for fast and consistent UI development.

* **shadcn/ui**
  Accessible, unstyled components built on Radix UI. Easy to customize and maintain.

* **Radix UI** (`dialog`, `popover`, `slider`, etc.)
  Low-level, accessible primitives used by shadcn/ui.

* **lucide-react**
  Lightweight, modern icon library.

---

### Drag & Drop

* **@hello-pangea/dnd**
  Maintained fork of `react-beautiful-dnd` with better React 18 support.

* **@dnd-kit**
  Used for lower-level drag-and-drop utilities and extensibility.

---

### Dates & Time

* **dayjs**
  Lightweight date manipulation library.

* **date-fns**
  Functional utilities for date formatting and comparison.

* **react-day-picker**
  Date range picker used in filters.

---

### Utilities

* **clsx** + **tailwind-merge**
  Clean conditional class handling without Tailwind conflicts.

* **debounce utility**
  Prevents excessive filter updates and re-renders.

---

### Linting & Tooling

* **ESLint (Next.js config)**
  Code quality and best practices.

* **PostCSS + Tailwind**
  Styling pipeline.

---

## 🔄 API & Data Flow

* API routes are located in `app/api/inquiries`
* Uses **mock data** (`src/mock/inquiries.ts`)
* Artificial delay (`delay.ts`) simulates real network latency
* Optimistic updates are applied when dragging inquiries between phases

---

## 🧪 Loader & UX

* Global loading state is stored in `inquiryStore`
* Custom **shadcn-style Loader** component is reused across:

  * Page load
  * Kanban board refresh
  * Filter updates
* Layout stability is preserved using fixed min-heights

---

## ✅ Key Features

* Drag & drop Kanban board
* Optimistic UI updates
* Filter sync with URL params
* Reusable loader
* Clean, scalable architecture

---

## 📌 Notes

This project is structured for **scalability**, **readability**, and **real-world patterns** often used in production-grade React + Next.js applications.

---

**Author:** Nikoloz Barkalaia
