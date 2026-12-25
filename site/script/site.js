// Ajoute un bouton « Copier » à chaque bloc de code.
for (const bloc of document.querySelectorAll(".texte pre")) {
  const cadre = document.createElement("div");
  cadre.className = "code";
  bloc.replaceWith(cadre);
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Copier";
  bouton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(bloc.textContent);
      bouton.textContent = "Copié";
    } catch {
      bouton.textContent = "Échec";
    }
    setTimeout(() => (bouton.textContent = "Copier"), 1500);
  });
  cadre.append(bloc, bouton);
}
