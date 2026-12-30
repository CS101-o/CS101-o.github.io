export default {
  layout: "layouts/article.njk",
  section: "Writing",
  sectionUrl: "/writing/index.html",
  collectionKey: "writing",
  kind: "Writing",
  isPost: true,
  eleventyComputed: {
    permalink: (data) => `/writing/${data.page.fileSlug}.html`,
  },
};
