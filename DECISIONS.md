# Key Technical & UX Decisions (Short Version)

This document summarizes the main architectural and UX decisions made during the development of the **Inquiry Kanban Board**.

---

## Drag-and-Drop Choice

**Library:** `@hello-pangea/dnd`

I chose `@hello-pangea/dnd` because it provides a stable, high-level API tailored for Kanban-style layouts. It supports list-to-list dragging, accessibility, and keyboard navigation out of the box, which significantly reduced implementation complexity.

**Alternative considered:** `@dnd-kit`  
While more flexible, it requires more manual coordination and boilerplate. For this project’s scope, the added complexity was unnecessary.

**Trade-off:**  
I prioritized reliability and development speed over low-level control.

---

## State Management

**Library:** `Zustand`

State is split into focused stores:
- `inquiryStore` – inquiries, loading state, optimistic updates
- `filterStore` – client name, minimum value, date range

**Why Zustand:**
- Minimal boilerplate
- No provider wrapping
- Fine-grained subscriptions improve performance
- Easy to reason about and scale

**Alternative considered:** Redux Toolkit  
Rejected due to higher complexity for a relatively small but interactive app.

---

## UX Decisions

### Live Filtering
- Filters update results immediately (client name, value, date range).
- Text input is debounced to avoid excessive updates.
- Date filtering is based on `eventDate`, aligning with business needs.

### Loading Experience
- Loaders are overlaid instead of conditionally removing layout elements.
- Prevents layout shifts (FilterPanel remains stable).
- Full-page loader is shown only on initial data load.

### Drag-and-Drop UX
- Optimistic updates ensure instant feedback.
- Columns maintain minimum height to avoid visual jumping.
- Drag interaction remains smooth even during background loading.

---

## URL Synchronization

Filters are synced with URL query parameters.

**Benefits:**
- Shareable and bookmarkable filtered views
- Predictable state on page refresh
- Better debugging and user experience

---

## What I Would Improve With More Time

### Technical
- Server-side filtering & pagination
- Request cancellation and race-condition handling
- Introduce React Query / TanStack Query for caching

### UX
- Column-level loading indicators
- Enhanced drag animations
- Improved keyboard-only interactions

### Quality
- Unit tests for stores and filters
- E2E tests for drag-and-drop flows
- Accessibility audits

---

## Summary

The architecture focuses on **clarity, responsiveness, and scalability**.  
Decisions were made to balance user experience with maintainable and extensible code.
