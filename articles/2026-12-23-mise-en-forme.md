---
title: Tout ce qu'un article peut contenir
description: Titres, listes, citations, tableaux et code coloré, pour vérifier le rendu d'un coup d'œil.
tags: [blog]
exemple: true
---

Un article s'écrit en Markdown : du texte simple, avec quelques signes pour la mise en forme. On obtient du **gras**, de l'*italique*, du `code` et des [liens](https://docs.github.com/fr/get-started/writing-on-github).

## Une liste

- Un premier point
- Un deuxième, avec un détail
  - Le détail
- Un dernier

## Une citation

> Une citation se place derrière un chevron.

## Du code

La couleur dépend du langage indiqué après les trois accents graves.

```js
// Renvoie les n premiers nombres de Fibonacci
function fibonacci(n) {
  const suite = [0, 1];
  while (suite.length < n) suite.push(suite.at(-1) + suite.at(-2));
  return suite.slice(0, n);
}

console.log(fibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]
```

## Un tableau

| Signe | Résultat |
| --- | --- |
| `**mot**` | **mot** |
| `*mot*` | *mot* |
| `## Titre` | Un titre de section |
