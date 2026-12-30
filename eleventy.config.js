import path from "node:path";

export default function (eleventyConfig) {
  // Static files (CSS, scripts, images, CV) are copied as they are.
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Articles marked `draft: true` show up in `npm start` but are left out of the published site.
  eleventyConfig.addPreprocessor("drafts", "md,njk", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  // Projects and experience follow the `weight` field (lowest first), then newest first.
  const byOrder = (a, b) =>
    (a.data.weight ?? 99) - (b.data.weight ?? 99) || b.date - a.date;
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/projects/*.md").sort(byOrder));
  eleventyConfig.addCollection("experience", (api) =>
    api.getFilteredByGlob("src/experience/*.md").sort(byOrder));
  // Projects and experience together, in the order set by `weight` (lowest first): the home-page grid.
  eleventyConfig.addCollection("work", (api) =>
    api.getFilteredByGlob(["src/projects/*.md", "src/experience/*.md"])
      .sort((a, b) => (a.data.weight ?? 99) - (b.data.weight ?? 99) || b.date - a.date));
  // Home page groups: featured case studies, the experience timeline, and the remaining projects.
  eleventyConfig.addCollection("featured", (api) =>
    api.getFilteredByGlob(["src/projects/*.md", "src/experience/*.md"])
      .filter((p) => p.data.featured)
      .sort((a, b) => (a.data.weight ?? 99) - (b.data.weight ?? 99)));
  eleventyConfig.addCollection("timeline", (api) =>
    api.getFilteredByGlob("src/experience/*.md")
      .sort((a, b) => (a.data.timeline ?? 99) - (b.data.timeline ?? 99) || b.date - a.date));
  eleventyConfig.addCollection("moreProjects", (api) =>
    api.getFilteredByGlob("src/projects/*.md")
      .filter((p) => !p.data.featured)
      .sort((a, b) => (a.data.weight ?? 99) - (b.data.weight ?? 99)));
  // Everything on one channel page: projects, roles and posts, in `weight` order.
  eleventyConfig.addCollection("channel", (api) =>
    api.getFilteredByGlob(["src/projects/*.md", "src/experience/*.md", "src/writing/*.md"])
      .sort((a, b) => (a.data.weight ?? 99) - (b.data.weight ?? 99) || b.date - a.date));
  eleventyConfig.addCollection("writing", (api) =>
    api.getFilteredByGlob("src/writing/*.md").sort((a, b) => b.date - a.date));

  // Turns a site path such as "/assets/css/site.css" into a link relative to the current page,
  // so the site works at any address (GitHub Pages, a subfolder, or opened from disk).
  eleventyConfig.addFilter("rel", (target, from) => {
    if (!target || /^[a-z]+:/i.test(target) || !target.startsWith("/")) return target;
    const [file, hash] = target.split("#");
    const fromDir = from.endsWith("/") ? from : path.posix.dirname(from);
    let out = path.posix.relative(fromDir, file) || path.posix.basename(file);
    return hash ? `${out}#${hash}` : out;
  });

  eleventyConfig.addFilter("monthYear", (d) =>
    new Date(d).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }));

  // Article headings get ids, so the "On this page" list can link to them.
  const slug = (t) => t.replace(/<[^>]+>/g, "").toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  eleventyConfig.addFilter("anchored", (html) =>
    String(html).replace(/<h2>(.*?)<\/h2>/g, (m, t) => `<h2 id="${slug(t)}">${t}</h2>`));
  eleventyConfig.addFilter("toc", (html) =>
    [...String(html).matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => ({ id: slug(m[1]), text: m[1].replace(/<[^>]+>/g, "") })));

  eleventyConfig.addFilter("year", () => new Date().getUTCFullYear());

  eleventyConfig.addFilter("readingTime", (html) => {
    const words = String(html).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(words / 220))} min read`;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
