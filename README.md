# Product Explorer Dashboard

A modern, responsive product browsing application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ✅ Product listing with responsive grid layout
- ✅ Search products by title (client-side)
- ✅ Filter products by category
- ✅ Product details page with dynamic routing
- ✅ Favorites feature with localStorage persistence
- ✅ Filter to show only favorites
- ✅ Loading states with skeleton UI
- ✅ Error handling with retry functionality
- ✅ Fully responsive design (mobile, tablet, desktop)

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **FakeStore API** (https://fakestoreapi.com/products)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd productExplorerDashboard
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
productExplorerDashboard/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (product listing)
│   ├── globals.css        # Global styles
│   └── products/
│       └── [id]/
│           └── page.tsx   # Product details page
├── components/            # React components
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   ├── ProductDetailsClient.tsx
│   ├── SearchBar.tsx
│   ├── CategoryFilter.tsx
│   ├── FavoritesFilter.tsx
│   ├── LoadingSkeleton.tsx
│   └── ErrorMessage.tsx
├── lib/                   # Utility functions
│   ├── api.ts            # API fetching functions
│   └── favorites.ts      # Favorites localStorage logic
└── types/                 # TypeScript type definitions
    └── product.ts
```

## Features Implementation

### Product Listing
- Fetches products from FakeStore API
- Displays products in a responsive grid (1-4 columns based on screen size)
- Shows product image, title, category, and price

### Search & Filtering
- Real-time search by product title (client-side filtering)
- Category filter with buttons for each category
- Favorites filter to show only favorited products

### Product Details
- Dynamic routing using Next.js App Router
- Server-side data fetching for better performance
- Large product image, full description, rating, and price
- Favorite toggle on detail page

### Favorites
- Mark/unmark products as favorites
- Persisted in localStorage
- Syncs across pages and browser sessions
- Visual indicator (heart icon) on favorited products

### Responsive Design
- Mobile-first approach
- Breakpoints: mobile (< 640px), tablet (640px-1024px), desktop (> 1024px)
- Grid adapts from 1 column (mobile) to 4 columns (desktop)

## Assumptions & Trade-offs

1. **Client-side filtering**: Search and category filtering are done client-side for instant feedback. For large datasets, server-side filtering would be more appropriate.

2. **No pagination**: All products are loaded at once. For production with large datasets, pagination or infinite scroll would be necessary.

3. **localStorage for favorites**: Simple client-side persistence. For multi-device sync, a backend would be needed.

4. **API caching**: Using Next.js revalidation (1 hour) to reduce API calls while keeping data relatively fresh.

5. **Error handling**: Basic error states with retry functionality. Production apps would benefit from more sophisticated error handling and logging.

## Future Enhancements

- [ ] Pagination or infinite scroll
- [ ] Sorting by price/rating
- [ ] Dark mode toggle
- [ ] Unit tests (Jest + React Testing Library)
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)
- [ ] Server Components optimization
- [ ] Add to cart functionality
- [ ] Product reviews section

## License

MIT
