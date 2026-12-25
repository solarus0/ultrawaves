const NOM = /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/;

export default {
  layout: "article.njk",
  permalink: ({ page }) => `/articles/${page.fileSlug}/`,

  // Arrête la publication avec un message clair si un article est incomplet.
  // Le site en ligne reste alors dans sa version précédente.
  eleventyDataSchema(data) {
    const fichier = data.page.inputPath.split("/").pop();
    const erreurs = [];
    if (!NOM.test(fichier))
      erreurs.push("le nom du fichier doit ressembler à 2026-01-31-mon-article.md (minuscules, chiffres, tirets, sans accent)");
    if (!data.title) erreurs.push("il manque « title: » en tête du fichier");
    if (!data.description) erreurs.push("il manque « description: » en tête du fichier");
    if (data.tags && !Array.isArray(data.tags)) erreurs.push("« tags: » doit être une liste, par exemple [linux, web]");
    if (erreurs.length) throw new Error(`Article « ${fichier} » : ${erreurs.join(" ; ")}.`);
  },
};
