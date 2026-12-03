import { PRODUCTS } from "@/data/products";

export default function sitemap() {
  const baseUrl = "https://equitia.in";

  const staticRoutes = [
    "",
    "/shop",
    "/skin-concerns",
    "/ingredients",
    "/about",
    "/contact",
    "/cart",
    "/search",
    "/privacy-policy",
    "/return-refund",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/shop" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/shop" ? 0.9 : 0.7,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...productRoutes];
}
