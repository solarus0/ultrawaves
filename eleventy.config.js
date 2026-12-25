import { readFileSync } from "node:fs";
import { HtmlBasePlugin, IdAttributePlugin } from "@11ty/eleventy";
import coloration from "@11ty/eleventy-plugin-syntaxhighlight";
import { vagues } from "./site/vagues.js";

const reglages = JSON.parse(readFileSync(new URL("./site.json", import.meta.url)));
const enLocal = process.env.ELEVENTY_RUN_MODE !== "build";

// GitHub Actions fournit l'adresse réelle du site (voir .github/workflows).
// Elle commence par http:// tant que le certificat n'est pas prêt : on garde
// https:// pour que les adresses du flux RSS ne changent pas ensuite.
const url = (process.env.SITE_URL || reglages.url).replace(/\/+$/, "").replace(/^http:\/\/(?!localhost)/, "https://");
const pathPrefix = `${process.env.SITE_CHEMIN || ""}/`;

const dateLongue = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });
const dateCourte = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: "UTC" });

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPlugin(IdAttributePlugin);
  config.addPlugin(coloration);

  config.addGlobalData("site", { ...reglages, url });

  config.addPassthroughCopy("images");
  config.addPassthroughCopy({ "site/style": "style", "site/script": "script", "site/polices": "polices" });
  config.ignores.add("README.md");
  config.ignores.add("modeles/**");

  // Un brouillon (draft: true) se voit en local, jamais sur le site publié.
  config.addPreprocessor("brouillons", "md", (data) => {
    if (data.draft && !enLocal) return false;
  });

  config.addCollection("articles", (api) =>
    api.getFilteredByGlob("articles/**/*.md").sort((a, b) => b.date - a.date || a.url.localeCompare(b.url)),
  );
  // « Linux » et « linux » partagent une seule page.
  const adresse = (tag) =>
    config.getFilter("slugify")(String(tag).replace(/\+/g, " plus").replace(/#/g, " sharp"));
  config.addFilter("adresseEtiquette", adresse);
  config.addCollection("etiquettes", (api) => {
    const parAdresse = new Map();
    for (const article of api.getFilteredByGlob("articles/**/*.md"))
      for (const nom of article.data.tags ?? []) {
        const e = parAdresse.get(adresse(nom)) ?? { nom, adresse: adresse(nom), articles: new Set() };
        e.articles.add(article);
        parAdresse.set(e.adresse, e);
      }
    return [...parAdresse.values()]
      .map((e) => ({ ...e, articles: [...e.articles].sort((a, b) => b.date - a.date) }))
      .sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  });

  config.addFilter("dateLongue", (d) => dateLongue.format(d));
  config.addFilter("dateCourte", (d) => dateCourte.format(d));
  config.addFilter("dateISO", (d) => d.toISOString().slice(0, 10));
  config.addFilter("horodatage", (d) => d.toISOString());
  config.addFilter("limite", (liste, n) => liste.slice(0, n));
  config.addFilter("parAnnee", (liste) => {
    const annees = new Map();
    for (const a of liste) {
      const annee = a.date.getUTCFullYear();
      annees.set(annee, [...(annees.get(annee) ?? []), a]);
    }
    return [...annees];
  });
  config.addFilter("voisins", (liste, page) => {
    const i = liste.findIndex((a) => a.url === page);
    return { suivant: liste[i - 1], precedent: liste[i + 1] };
  });
  config.addFilter("tempsDeLecture", (html = "") => {
    const mots = html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(mots / 220))} min de lecture`;
  });
  // Les lecteurs RSS ont besoin d'adresses complètes.
  config.addFilter("liensComplets", (html = "") => html.replace(/(href|src)="\/(?!\/)/g, `$1="${url}/`));
  config.addShortcode("vagues", vagues);

  // Un tableau large défile dans son cadre au lieu d'élargir la page.
  config.amendLibrary("md", (md) => {
    md.renderer.rules.table_open = () => '<div class="cadre" tabindex="0"><table>\n';
    md.renderer.rules.table_close = () => "</table></div>\n";
  });

  return {
    pathPrefix,
    // Le Markdown n'est pas lu comme un gabarit : {{ }} et {% %} s'affichent tels quels.
    markdownTemplateEngine: false,
    dir: { input: ".", output: "_site", includes: "site/gabarits", data: "site/donnees" },
  };
}
