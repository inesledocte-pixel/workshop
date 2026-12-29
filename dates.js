// LES DATES DES WORKSHOPS : le seul fichier à changer pour ajouter ou retirer une séance.
// Une date passée disparaît toute seule. "complet: true" ferme un créneau. "lien" = lien de paiement de la séance.
// Dates validées par Ines le 29 déc. 2026 (salle vérifiée) : 6 et 20 février, 6 et 20 mars, dim. 4 et sam. 17 avril, dim. 2, sam. 15 et 29 mai, 12 et 26 juin.
window.SEANCES = [
  { jour: "2027-02-06", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-02-20", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-03-06", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-03-20", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-04-04", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-04-17", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-05-02", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-05-15", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-05-29", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-06-12", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] },
  { jour: "2027-06-26", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "" }] }
];
// Petite phrase sous les dates ("" = rien).
window.BIENTOT = "";
