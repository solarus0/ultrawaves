# Ultrawaves

Blog statique sur l'informatique et la technologie. Les articles sont des fichiers Markdown, et le site se reconstruit à chaque changement sur la branche principale.

## Écrire un article

1. Dans `articles/`, créez un fichier nommé `AAAA-MM-JJ-titre-court.md` (minuscules, chiffres et tirets, sans accent).
2. Copiez l'en-tête de [`modeles/article.md`](modeles/article.md) et remplissez-le. `title` et `description` sont obligatoires.
3. Validez avec **Commit changes**.

L'onglet **Actions** montre l'avancement. S'il manque quelque chose, la publication s'arrête avec un message qui nomme le fichier, et le site en ligne ne change pas.

| Pour | Modifiez |
| --- | --- |
| Ajouter une image | `images/`, puis `![description](/images/nom.png)` dans l'article |
| Garder un brouillon | `draft: true` dans l'en-tête |
| Vous présenter | `pages/a-propos.md` |
| Changer le titre ou la description du blog | `site.json` |
| Changer les couleurs | le début de `site/style/site.css` |

Un brouillon n'apparaît pas sur le site, mais son fichier reste visible si le dépôt est public.

## Première mise en ligne

Dans **Settings > Pages**, choisissez **GitHub Actions** comme source, puis relancez « Publier le blog » dans l'onglet **Actions**. Avec GitHub Free, le dépôt doit être public.

Un nom de domaine se règle au même endroit. Relancez ensuite la publication pour que le site prenne sa nouvelle adresse.

## Voir le site sur son ordinateur

Avec Node.js 22 ou plus récent :

```bash
npm install
npm run dev
```

Le site s'affiche sur http://localhost:8080, brouillons compris.
