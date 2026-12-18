# هيكل المشروع

- `src/app/` — الصفحات (App Router) + API Routes
- `src/components/` — مكونات React
  - `layout/` — Header, Footer, MobileNav
  - `ui/` — Button, Card, Badge, Input, Modal, Skeleton, StarRating
  - `home/` — Hero, CategoriesGrid, FeaturedStores, MostOrdered
  - `store/` — StoreHeader, StoreInfo, StoreProducts
  - `product/` — ProductGallery, ProductInfo, ContactButton
  - `dashboard/` — StatsCard, StoreForm, ProductForm
- `src/lib/` — منطق (supabase, auth, whatsapp, rateLimit, upload, validation)
- `src/config/` — الإعدادات المركزية
- `src/content/` — النصوص العربية
- `src/styles/` — التوكنز (CSS Variables)
- `supabase/migrations/` — SQL