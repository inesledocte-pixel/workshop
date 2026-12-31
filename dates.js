// LES DATES DES WORKSHOPS : le seul fichier à changer pour ajouter ou retirer une séance.
// Une date passée disparaît toute seule. "complet: true" ferme un créneau. "lien" = lien de paiement de la séance.
// Dates validées par Ines le 29 déc. 2026 (salle vérifiée) : 6 et 20 février, 6 et 20 mars, dim. 4 et sam. 17 avril, dim. 2, sam. 15 et 29 mai, 12 et 26 juin.
window.SEANCES = [
  { jour: "2027-02-06", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/9B6aEZ3RI4qs5Ki0994AU00" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/3cI4gB1JA3mogoWg874AU01" }] },
  { jour: "2027-02-20", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/fZu9AVcoebSU8WudZZ4AU02" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/4gM5kF3RI8GI1u24pp4AU03" }] },
  { jour: "2027-03-06", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/6oUfZj9c20acfkS8FF4AU04" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/14AdRbbkae12egOdZZ4AU05" }] },
  { jour: "2027-03-20", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/00w5kFdsi4qs1u22hh4AU06" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/5kQfZjfAq6yA8WubRR4AU07" }] },
  { jour: "2027-04-04", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/dRm6oJcoe4qs3CabRR4AU08" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/3cIdRb73Ug9adcK9JJ4AU09" }] },
  { jour: "2027-04-17", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/bJe7sN2NEbSU8WudZZ4AU0a" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/6oU4gB5ZQ4qs2y61dd4AU0b" }] },
  { jour: "2027-05-02", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/eVq14pfAqg9a2y6cVV4AU0c" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/fZufZjdsibSU2y6bRR4AU0d" }] },
  { jour: "2027-05-15", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/14AbJ3gEug9ab4C1dd4AU0e" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/aFa3cx4VM4qsegOaNN4AU0f" }] },
  { jour: "2027-05-29", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/4gMfZjgEu0ac7Sq9JJ4AU0g" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/14A9AVewmbSU5Ki3ll4AU0h" }] },
  { jour: "2027-06-12", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/3cI7sNgEu8GI1u2cVV4AU0i" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/aFadRb0FwaOQb4CdZZ4AU0j" }] },
  { jour: "2027-06-26", creneaux: [{ nom: "Matin", heures: "10 h – 13 h 30", lien: "https://buy.stripe.com/3cIaEZag6cWY7SqcVV4AU0k" }, { nom: "Après-midi", heures: "14 h 30 – 18 h", lien: "https://buy.stripe.com/14AeVf3RIe121u2cVV4AU0l" }] }
];
// Petite phrase sous les dates ("" = rien).
window.BIENTOT = "";
