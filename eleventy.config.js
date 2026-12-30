// Eleventy build for the Vanguard Health Group site.
// Page copy and image paths live in content/*.json (edited by the client via Pages CMS, see .pages.yml).
// The six root .html files are Nunjucks templates that read from that content.
const fs = require("fs");
const path = require("path");

// Fails the build if a page references an image that does not exist with that exact
// filename and letter case. Vercel's filesystem is case-sensitive (".jpeg" vs ".JPG" broke prod before),
// while macOS is not, so a plain fs.existsSync() check would miss it locally.
function existsExactCase(relPath) {
  const parts = relPath.split("/").filter(Boolean);
  let dir = __dirname;
  for (const part of parts) {
    if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(part)) return false;
    dir = path.join(dir, part);
  }
  return true;
}

module.exports = function (eleventyConfig) {
  for (const p of ["css", "js", "Icons", "brand_assets", "robots.txt", "sitemap.xml"]) {
    eleventyConfig.addPassthroughCopy(p);
  }
  // Local-only backups that are gitignored and never deployed.
  eleventyConfig.ignores.add("brand_assets/Archived/**");
  eleventyConfig.ignores.add("figma/**");
  eleventyConfig.ignores.add("node_modules/**");

  // Keep the existing URLs (about.html, not about/index.html).
  eleventyConfig.addGlobalData("permalink", () => (data) => `${data.page.filePathStem}.html`);

  // Build-time values for shared components (_includes/).
  eleventyConfig.addGlobalData("build", { year: new Date().getFullYear() });
  // "/about" -> "about.html": marks the current page in the nav.
  eleventyConfig.addFilter("pageFile", (stem) => `${String(stem).split("/").pop()}.html`);

  // "**bold**" in a CMS text field becomes <strong>bold</strong>; everything else is escaped.
  eleventyConfig.addFilter("bold", (value) => {
    const esc = String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    return esc.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  });

  eleventyConfig.addTransform("check-images", function (html) {
    if (!this.page.outputPath || !this.page.outputPath.endsWith(".html")) return html;
    const missing = [];
    for (const m of html.matchAll(/<(?:img|video)[^>]*\ssrc="([^"]+)"/g)) {
      const src = m[1].replace(/^\//, "");
      if (/^https?:/.test(src)) continue;
      if (!existsExactCase(decodeURI(src))) missing.push(src);
    }
    if (missing.length) {
      throw new Error(
        `${this.page.inputPath}: image file not found (check the exact filename and capital letters): ${missing.join(", ")}`
      );
    }
    return html;
  });

  return {
    dir: { input: ".", data: "content", output: "_site" },
    templateFormats: ["html"],
    htmlTemplateEngine: "njk",
  };
};
