export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://www.jmmlabs.tech/sitemap.xml",
    host: "https://www.jmmlabs.tech",
  };
}
