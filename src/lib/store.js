// অ্যাডমিন প্যানেলের সেভ করা ডেটা: এখানে যে কী-গুলো অনুমোদিত, শুধু সেগুলোই সংরক্ষণ হবে
export const STORE_KEYS = [
  'eha_site_config',
  'eha_courses',
  'eha_pdfs',
  'eha_free_resources',
  'eha_reviews',
  'eha_offer_bundle',
  'eha_bundle_end_ts',
  'eha_admin_collections',
];

export function isStoreKey(k) {
  return STORE_KEYS.includes(k);
}
