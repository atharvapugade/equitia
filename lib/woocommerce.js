/**
 * WooCommerce Integration Architecture Notes for Equitia (https://equitia.in)
 *
 * The live Equitia website runs on WordPress + WooCommerce and exposes the public
 * WooCommerce Store API at:
 *   GET https://equitia.in/wp-json/wc/store/v1/products?per_page=50
 *
 * Live Catalog Mapping (verified):
 *   98   -> anti-acne              (Anti Acne Face Cleanser, INR 280.00)
 *   97   -> anti-acne-2            (Anti Acne Face Serum, INR 352.00)
 *   192  -> brightening            (Brightening & Anti Acne Face Wash, INR 298.00)
 *   107  -> brightening_face_serum (Brightening Face Serum, INR 532.00)
 *   106  -> beauty_benefit_cream   (Beauty Benefit Cream, INR 352.00)
 *   1089 -> gray-hair              (Insta Gray Hair Touch Up, INR 397.00)
 *
 * Integration Requirements for Production Checkout / Live Sync:
 *   1. Read-only Store API: Configure CORS or a Next.js server Route Handler proxy
 *      to read live stock & pricing from /wp-json/wc/store/v1/products.
 *   2. Cart & Checkout: Because browser cross-origin cookies/nonces cannot submit
 *      directly to equitia.in's WooCommerce Store API without server-side session
 *      forwarding or headless WooCommerce REST API keys (WC_CONSUMER_KEY /
 *      WC_CONSUMER_SECRET), this frontend keeps cart state in localStorage and
 *      routes checkout initiation transparently to https://equitia.in/checkout/ or
 *      provides direct WooCommerce add-to-cart handoff URLs when enabled.
 *   3. Newsletter & Contact Forms: Connect to FluentCRM / WPForms / SMTP endpoints
 *      via Next.js Route Handlers with environment-stored credentials.
 */

export const WOOCOMMERCE_CONFIG = {
  storeUrl: "https://equitia.in",
  storeApiProducts: "https://equitia.in/wp-json/wc/store/v1/products",
  checkoutUrl: "https://equitia.in/checkout/",
};

export function getWooCommerceAddToCartUrl(productId, quantity = 1) {
  return `${WOOCOMMERCE_CONFIG.storeUrl}/?add-to-cart=${productId}&quantity=${quantity}`;
}
