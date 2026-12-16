export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/thank-you", "/api/"] },
    sitemap: "https://www.metromover.co.nz/sitemap.xml",
  };
}
