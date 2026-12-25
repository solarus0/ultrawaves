---
title: Lire une réponse HTTP avec curl
description: Trois commandes pour voir ce qu'un serveur renvoie vraiment, avant d'accuser le navigateur.
tags: [web, terminal]
exemple: true
---

Quand une page se comporte mal, le navigateur ajoute son cache et ses extensions au problème. `curl` montre la réponse du serveur seule.

## Voir les en-têtes

```bash
# -s : sans barre de progression, -I : en-têtes seulement
curl -sI https://example.com
```

L'option `-I` envoie une requête `HEAD`. Certains serveurs y répondent autrement qu'à un `GET`. Pour garder un vrai `GET` et n'afficher que les en-têtes :

```bash
curl -s -o /dev/null -D - https://example.com
```

## Suivre les redirections

```bash
curl -sIL https://example.com
```

Avec `-L`, chaque étape s'affiche dans l'ordre. Les codes les plus courants :

| Code | Nom | Ce que ça veut dire |
| --- | --- | --- |
| 200 | OK | La ressource est renvoyée |
| 301 | Moved Permanently | Elle a changé d'adresse pour de bon |
| 304 | Not Modified | La copie en cache est encore bonne |
| 404 | Not Found | Le serveur ne trouve rien à cette adresse |
| 503 | Service Unavailable | Le serveur ne peut pas répondre pour le moment |

## Mesurer le temps

```bash
curl -s -o /dev/null -w "connexion %{time_connect}s, total %{time_total}s\n" https://example.com
```

Un écart important entre les deux vient souvent du temps de réponse du serveur ou du poids de la page.
