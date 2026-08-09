<div align="center">

<img src="img/core-mark-192.png" width="72" height="72" alt="Marque de Core">

# Core — Mentions légales

**Un outil [Core](https://core-agency.be), agence digitale à Charleroi**

**Mentions légales et politique de confidentialité pour une entreprise belge.**

Un formulaire à gauche, les deux documents qui s'écrivent à droite.
Rien n'est envoyé nulle part.

[![Essayer](https://img.shields.io/badge/Essayer%20maintenant-6355E0?style=for-the-badge&logoColor=white)](https://core-agency.github.io/core-mentions-legales/)

![Licence](https://img.shields.io/badge/licence-MIT-1A1A1A?style=for-the-badge&labelColor=1A1A1A)
![Dépendances](https://img.shields.io/badge/dépendances-aucune-1A1A1A?style=for-the-badge&labelColor=1A1A1A)
![Hors ligne](https://img.shields.io/badge/fonctionne%20hors%20ligne-oui-1A1A1A?style=for-the-badge&labelColor=1A1A1A)

**[core-agency.github.io/core-mentions-legales](https://core-agency.github.io/core-mentions-legales/)**

</div>

---

> ### Ceci est un modèle, pas un document prêt à publier
>
> Il rassemble les mentions qu'impose le Code de droit économique et les
> informations qu'exige l'article 13 du RGPD. Votre situation peut en demander
> d'autres : profession réglementée, vente à distance, données sensibles,
> transferts hors Union européenne.
>
> **Faites-le relire avant de le mettre en ligne.** Ce n'est pas un conseil
> juridique, et publier un texte qu'on n'a pas compris ne protège personne.

## Pourquoi

Tout site professionnel belge doit identifier son éditeur et informer les
visiteurs du traitement de leurs données. Les modèles qui circulent sont
souvent français — donc citent les mauvais textes — ou vendus par abonnement.

Celui-ci vise juste : numéro d'entreprise qui tient lieu de RPM, régime de la
franchise TVA, Autorité de protection des données belge, durées de
conservation conformes au Code de droit économique.

## Ce qu'il produit

**Mentions légales** — éditeur, forme juridique, numéro d'entreprise, TVA ou
mention de franchise, adresse, contact, éditeur responsable, hébergeur,
propriété intellectuelle, responsabilité, droit applicable.

**Politique de confidentialité** — responsable du traitement, tableau des
traitements avec finalité, base légale et durée pour chacun, destinataires,
transferts hors UE le cas échéant, droits, réclamation auprès de l'APD,
cookies.

Huit traitements sont proposés à cocher : formulaire de contact, demande de
devis, lettre d'information, commande ou réservation, comptes utilisateurs,
mesure d'audience, carte intégrée, widgets sociaux. Chacun ajoute sa ligne au
tableau, avec **sa** base légale — art. 6.1.a, 6.1.b, 6.1.c ou 6.1.f — et non
une formule passe-partout.

## Détails qui comptent

**Les champs vides restent visibles.** Un trou non rempli s'affiche surligné,
« à compléter ». Un document publié avec un blanc silencieux est pire qu'un
document absent.

**Le numéro de TVA se déduit du numéro d'entreprise.** En Belgique, c'est le
même numéro précédé de `BE`. Décocher l'assujettissement remplace la ligne par
la mention de franchise, art. 56*bis*.

**Tout est échappé avant insertion.** Une dénomination contenant `&` ou `<`
casserait le HTML produit ; une balise `<script>` saisie dans un champ
s'affiche telle quelle et ne s'exécute jamais. C'est vérifié par un test.

**Le presse-papiers a un repli.** L'API `clipboard` exige un contexte
sécurisé : ouverte en `file://`, la page sélectionne le texte pour que
`Ctrl+C` fonctionne quand même.

## Vérifié

Dix-sept contrôles automatisés : reprise de chaque champ, bascule de la
franchise TVA, apparition et disparition des traitements cochés, ajout de la
section « transferts hors UE », présence de l'adresse de l'APD, et
l'échappement d'une balise `<script>` saisie dans le nom de l'entreprise.

## Utiliser

Téléchargez le dossier et ouvrez `index.html`. Remplissez, copiez le texte ou
téléchargez le fichier HTML, puis intégrez-le à votre site.

## Structure

```
index.html            le formulaire et les deux documents
css/mentions.css      charte Core : violet, lavande, Lexend Deca
js/mentions.js        génération des textes, échappement, export
fonts/                Lexend Deca, sous licence OFL
```

## Licence

MIT — voir [LICENSE](LICENSE). Le code est libre ; les textes produits sont
les vôtres.

---

<div align="center">

Construit par [Core](https://core-agency.be), agence digitale à Charleroi.

</div>
