module.exports = function (eleventyConfig) {
  // Todo lo que ya existe se copia tal cual, sin tocarlo
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy("styles.css");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy("llms.txt");
  eleventyConfig.addPassthroughCopy("sitemap.xml");
  eleventyConfig.addPassthroughCopy("index.html");
  eleventyConfig.addPassthroughCopy("listings.html");
  eleventyConfig.addPassthroughCopy("videos.html");
  eleventyConfig.addPassthroughCopy("testimonios.html");
  eleventyConfig.addPassthroughCopy("clientes.html");
  eleventyConfig.addPassthroughCopy("blog.html");
  eleventyConfig.addPassthroughCopy("guia-vivir-palm-beach");
  eleventyConfig.addPassthroughCopy("guia-compradores");
  eleventyConfig.addPassthroughCopy("guia-programas");
  eleventyConfig.addPassthroughCopy("cuenta-completa");
  eleventyConfig.addPassthroughCopy("documentos-w2");
  eleventyConfig.addPassthroughCopy("documentos-1099");
  eleventyConfig.addPassthroughCopy("guia-recast");
  eleventyConfig.addPassthroughCopy("guia-escuela");
  eleventyConfig.addPassthroughCopy("guia-boynton");
  eleventyConfig.addPassthroughCopy("sitios-inversionistas");
  eleventyConfig.addPassthroughCopy("tabla-ciudades");
  eleventyConfig.addPassthroughCopy("tabla");
  eleventyConfig.addPassthroughCopy("agenda");
  eleventyConfig.addPassthroughCopy("ciudades");
  eleventyConfig.addPassthroughCopy("cita");
  eleventyConfig.addPassthroughCopy("funnel");
  eleventyConfig.addPassthroughCopy("casa");
  eleventyConfig.addPassthroughCopy("conecta");
  eleventyConfig.addPassthroughCopy("instagram");
  eleventyConfig.addPassthroughCopy("tiktok");
  eleventyConfig.addPassthroughCopy("facebook");
  eleventyConfig.addPassthroughCopy("youtube");
  eleventyConfig.addPassthroughCopy("guia-youtube");
  eleventyConfig.addPassthroughCopy("vivir-aqui");
  eleventyConfig.addPassthroughCopy("vivir-en-palm-beach");
  eleventyConfig.addPassthroughCopy("vivir-bien");
  eleventyConfig.addPassthroughCopy("tabla-1099");
  eleventyConfig.addPassthroughCopy("ingreso-1099");
  eleventyConfig.addPassthroughCopy("cierre");
  eleventyConfig.addPassthroughCopy("gastos-de-cierre");
  eleventyConfig.addPassthroughCopy("content/listings.json");
  eleventyConfig.addPassthroughCopy("content/testimonials.json");
  eleventyConfig.addPassthroughCopy("content/reviews.json");

  // Filtro para convertir datos a JSON válido dentro de plantillas
  eleventyConfig.addFilter("jsonify", function (value) {
    return JSON.stringify(value === undefined ? "" : value);
  });

  // Colección de artículos del blog, ordenados del más nuevo al más viejo
  eleventyConfig.addCollection("blogPosts", function (collectionApi) {
    return collectionApi.getFilteredByGlob("eleventy-src/blog/*.md").sort((a, b) => b.date - a.date);
  });

  return {
    dir: {
      input: "eleventy-src",
      output: "_site",
      includes: "_includes"
    },
    templateFormats: ["md", "njk"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
