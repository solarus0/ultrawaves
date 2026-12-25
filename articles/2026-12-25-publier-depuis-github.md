---
title: Publier un article depuis GitHub
description: Créer, illustrer et corriger un article sans rien installer, directement dans le navigateur.
tags: [blog, github]
exemple: true
---

Chaque article de ce blog est un fichier Markdown rangé dans le dossier `articles/`. Quand un fichier change sur la branche principale, GitHub reconstruit le site et le remet en ligne.

## Créer l'article

1. Sur la page du dépôt, ouvrez le dossier `articles/`.
2. Choisissez **Add file**, puis **Create new file**.
3. Nommez le fichier avec la date et un titre court, par exemple `2026-12-31-mon-article.md`.
4. Collez l'en-tête ci-dessous, puis écrivez à la suite.
5. Validez avec **Commit changes**.

```yaml
---
title: Mon article
description: Une phrase pour le présenter.
tags: [linux, web]
---
```

La date du nom de fichier devient la date de l'article, et le reste devient son adresse.

## Ajouter une image

Déposez l'image dans le dossier `images/`, puis appelez-la dans l'article :

```markdown
![Ce que montre l'image](/images/mon-image.png)
```

## Garder un brouillon

Ajoutez `draft: true` dans l'en-tête. L'article reste hors du site tant que la ligne est là. Attention : si le dépôt est public, le fichier du brouillon y reste lisible.

## Corriger ou supprimer

Ouvrez le fichier et cliquez sur le crayon pour le modifier. Pour retirer un article, supprimez son fichier.
