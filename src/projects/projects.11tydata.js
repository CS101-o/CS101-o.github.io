export default {
  layout: "layouts/article.njk",
  section: "Projects",
  sectionUrl: "/projects/index.html",
  collectionKey: "work",
  kind: "Project",
  eleventyComputed: {
    permalink: (data) => `/projects/${data.page.fileSlug}.html`,
  },
};
