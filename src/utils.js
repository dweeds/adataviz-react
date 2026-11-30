// Fonctions pures : elles reçoivent des données et renvoient des données.
// Pas de DOM, pas de fetch : c'est ce qui permet de les tester avec Jest.

// "75001" → "1er", "75020" → "20e", "75116" (Paris 16e, nord) → "16e"
export const formaterArrondissement = (codePostal) => {
  if (!codePostal || !codePostal.startsWith("75")) {
    return "";
  }
  const numero = Number(codePostal.slice(3));
  if (numero === 1) {
    return "1er";
  }
  return numero + "e";
};

// Reçoit un défibrillateur brut de l'API, renvoie un objet propre
export const formaterDefibrillateur = (brut) => {
  return {
    nom: brut.nom_etabl,
    codePostal: brut.code_post,
    arrondissement: formaterArrondissement(brut.code_post),
    typeEtablissement: brut.type_etabl,
    adressePostale: brut.adr_post,
  };
};

// Garde seulement les codes postaux de Paris intra-muros (75001 à 75020, plus 75116)
// À la place de offset=4, qui sautait des groupes sans dire lesquels
export const garderArrondissementsParisiens = (groupes) => {
  return groupes.filter((groupe) => formaterArrondissement(groupe.code_post) !== "");
};

// Garde les défibrillateurs dont le nom contient la recherche, sans tenir compte des majuscules
export const filtrerParNom = (defibrillateurs, recherche) => {
  return defibrillateurs.filter((defib) => defib.nom.toLowerCase().includes(recherche.toLowerCase()));
};

// Garde les défibrillateurs d'un code postal ; une valeur vide veut dire « tous »
export const filtrerParArrondissement = (defibrillateurs, codePostal) => {
  if (codePostal === "") {
    return defibrillateurs;
  }
  return defibrillateurs.filter((defib) => defib.codePostal === codePostal);
};

// Renvoie une copie triée par nom (de A à Z), sans modifier le tableau d'origine
export const trierParNom = (defibrillateurs) => {
  return [...defibrillateurs].sort((a, b) => a.nom.localeCompare(b.nom));
};
