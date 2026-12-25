// Dessine un champ d'ondes en SVG. La même graine donne toujours le même
// dessin : chaque article a donc sa propre signature, tirée de son adresse.

function hasard(graine) {
  let h = 2166136261;
  for (const c of graine) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    h = Math.imul(h ^ (h >>> 13), 3266489917);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

export function vagues(graine, { largeur = 240, hauteur = 160, rubans = 7 } = {}) {
  const r = hasard(graine);
  const cycles = 1 + r() * 1.3;
  const phase = r() * Math.PI * 2;
  const glissement = 0.35 + r() * 0.45;
  const amplitude = hauteur * (0.13 + r() * 0.09);
  const accent = 1 + Math.floor(r() * (rubans - 2));
  const pas = 48;

  const y = (i, x) => {
    const t = x / largeur;
    const enveloppe = 0.35 + 0.65 * Math.sin(Math.PI * t) ** 2;
    const onde =
      Math.sin(t * cycles * Math.PI * 2 + phase + i * glissement) +
      0.35 * Math.sin(t * cycles * Math.PI * 4.6 - phase + i * 0.5);
    return hauteur * (0.26 + (i * 0.85) / rubans) + onde * enveloppe * amplitude;
  };

  let formes = "";
  for (let i = 0; i < rubans; i++) {
    const points = [];
    for (let k = 0; k <= pas; k++) {
      const x = (k * largeur) / pas;
      points.push(`${x.toFixed(1)} ${y(i, x).toFixed(1)}`);
    }
    const ton = i === accent ? "accent" : `ton${i % 4}`;
    formes += `<path class="${ton}" d="M${points.join("L")}V${hauteur * 2}H0Z"/>`;
  }
  return `<svg class="vagues" viewBox="0 0 ${largeur} ${hauteur}" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">${formes}</svg>`;
}
