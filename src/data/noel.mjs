/* =====================================================================
   OFFRES DE NOËL 2026 (annonce du partenaire Boxing Center) — seule source.
   PRISE MMA reste un média : tout ce qui en découle est marqué « Annonce ».
   NOEL_FIN est l'unique date : le build ne pose rien après elle, le script
   de tête éteint ce qui resterait affiché après minuit le 31.
   ===================================================================== */
export const NOEL_FIN = "2026-12-31T23:59:59+01:00";
export const noelActif = (t = Date.now()) => t < Date.parse(NOEL_FIN);
export const lienNoel = (medium, contenu) =>
  `https://boutique.boxingcenter.fr/offre-noel?utm_source=actu-mma.com&utm_medium=${medium}&utm_campaign=noel-2026${contenu ? `&utm_content=${contenu}` : ""}`;
export const BOUTON_NOEL = "JE PROFITE DES OFFRES DE NOËL";
