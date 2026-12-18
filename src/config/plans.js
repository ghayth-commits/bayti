export const PLANS = {
  free: { id: 'free', nameAr: 'مجاني', priceYer: 0,
    features: { featured: false, verifiedBadge: false, searchPriority: 0, homeBanner: false, analytics: false } },
  pro: { id: 'pro', nameAr: 'احترافي', priceYer: 2500,
    features: { featured: true, verifiedBadge: true, searchPriority: 1, homeBanner: false, analytics: true } },
  premium: { id: 'premium', nameAr: 'مميز', priceYer: 6000,
    features: { featured: true, verifiedBadge: true, searchPriority: 2, homeBanner: true, analytics: true } },
};
export default PLANS;