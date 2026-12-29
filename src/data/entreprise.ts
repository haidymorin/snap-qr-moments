/* L'identité légale de l'entreprise, à un seul endroit.
 *
 * Les mentions légales et les CGV affichent les mêmes informations : les
 * écrire deux fois, c'est prendre le risque qu'une seule soit mise à jour le
 * jour d'un déménagement. Tout ce qui figure ici est public sur le site.
 *
 * Le code APE n'y est pas, exprès : toute la nomenclature change au
 * 1er janvier 2027, et rien n'oblige à l'afficher. */

const A_COMPLETER = "[à compléter]";

export const ENTREPRISE = {
  siret: "130 335 409 00012",
  rcs: "Bobigny 130 335 409",
  /* L'adresse est masquée dans les registres publics à la demande de la
     dirigeante : ne pas la remplir sans son accord explicite. */
  siege: A_COMPLETER,
  /** Nom, adresse postale et site du médiateur, dès l'adhésion signée. */
  mediateur: A_COMPLETER,
};
