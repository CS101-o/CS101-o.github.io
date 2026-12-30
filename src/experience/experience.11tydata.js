export default {
  layout: "layouts/article.njk",
  section: "Experience",
  sectionUrl: "/experience/index.html",
  collectionKey: "work",
  kind: "Experience",
  eleventyComputed: {
    permalink: (data) => `/experience/${data.page.fileSlug}.html`,
  },
};
