/* ==========================================================================
   CORE — MENTIONS LEGALES
   --------------------------------------------------------------------------
   Aucune dependance, aucune requete reseau. Les deux documents se
   reconstruisent a chaque frappe, entierement dans la page.

   ⚠️ CE FICHIER PRODUIT UN MODELE, PAS UN AVIS JURIDIQUE.
   Les mentions reprises viennent du Code de droit economique (livre III,
   art. III.74 : identification de l'entreprise) et de l'article 13 du RGPD
   (information des personnes concernees). Une situation particuliere —
   profession reglementee, donnees sensibles, vente a distance — en exige
   d'autres. Le texte le dit lui-meme, en tete de page et dans le document.
   ========================================================================== */

(function () {
  'use strict';

  const $ = (s) => document.querySelector(s);

  /* Echapper AVANT insertion : une denomination contenant « & » ou « < »
     casserait le HTML produit, et le fichier telecharge serait invalide. */
  function ech(v) {
    return String(v || '').replace(/[&<>"]/g, (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  /** Texte saisi, ou un marqueur bien visible si le champ est vide. */
  function val(id, marqueur) {
    const v = $('#' + id).value.trim();
    return v ? ech(v) : '<mark>' + ech(marqueur) + '</mark>';
  }
  function brut(id) { return $('#' + id).value.trim(); }

  /* --------------------------------------------------------------------
     LES TRAITEMENTS
     --------------------------------------------------------------------
     Chaque case cochee ajoute une ligne au tableau de l'article 13 :
     finalite, base legale, duree. Les bases legales sont celles de
     l'article 6.1 du RGPD, citees par leur lettre — c'est ce que verifie
     une autorite de controle.
     -------------------------------------------------------------------- */
  const TRAITEMENTS = [
    { id: 'fContact', quoi: 'Nom, adresse e-mail, message',
      finalite: 'Répondre à une demande envoyée par le formulaire de contact',
      base: 'Intérêt légitime — art. 6.1.f (répondre à qui nous sollicite)',
      duree: 'Trois ans à compter du dernier échange' },
    { id: 'fDevis', quoi: 'Coordonnées, description du projet, budget indiqué',
      finalite: 'Établir et suivre une demande de devis',
      base: 'Mesures précontractuelles — art. 6.1.b',
      duree: 'Trois ans après le devis, ou sept ans s\'il a débouché sur une facture' },
    { id: 'fNewsletter', quoi: 'Adresse e-mail, date de l\'inscription',
      finalite: 'Envoyer la lettre d\'information',
      base: 'Consentement — art. 6.1.a, retirable à tout moment',
      duree: 'Jusqu\'au retrait du consentement ou au désabonnement' },
    { id: 'fCommande', quoi: 'Identité, coordonnées, détail de la commande, montants',
      finalite: 'Traiter une commande ou une réservation et en assurer le suivi',
      base: 'Exécution du contrat — art. 6.1.b, et obligation légale pour la facturation — art. 6.1.c',
      duree: 'Sept ans, durée de conservation des pièces comptables imposée par le Code de droit économique' },
    { id: 'fCompte', quoi: 'Identifiant, adresse e-mail, mot de passe chiffré, historique',
      finalite: 'Gérer un compte utilisateur et l\'accès à un espace réservé',
      base: 'Exécution du contrat — art. 6.1.b',
      duree: 'Tant que le compte existe, puis un an après sa suppression' },
    { id: 'fMesure', quoi: 'Pages consultées, durée de visite, type d\'appareil',
      finalite: 'Mesurer l\'audience du site et en améliorer le contenu',
      base: 'Consentement — art. 6.1.a, recueilli avant tout dépôt de traceur',
      duree: 'Treize mois au maximum pour les traceurs, vingt-cinq mois pour les statistiques agrégées' },
    { id: 'fCarte', quoi: 'Adresse IP, transmise au fournisseur de la carte',
      finalite: 'Afficher un plan d\'accès',
      base: 'Consentement — art. 6.1.a, la carte ne se charge qu\'après acceptation',
      duree: 'Voir la politique du fournisseur de la carte' },
    { id: 'fSociaux', quoi: 'Adresse IP et identifiants de session, transmis au réseau concerné',
      finalite: 'Afficher un contenu publié sur un réseau social',
      base: 'Consentement — art. 6.1.a',
      duree: 'Voir la politique du réseau concerné' },
  ];

  /* --------------------------------------------------------------------
     MENTIONS LEGALES
     -------------------------------------------------------------------- */

  function mentionsLegales() {
    const nom = val('nom', 'dénomination à compléter');
    const forme = brut('forme');
    const bce = val('bce', 'numéro BCE à compléter');
    const adresse = val('adresse', 'adresse à compléter').replace(/\n/g, '<br>');
    const email = val('email', 'e-mail à compléter');
    const tel = brut('tel');
    const site = val('site', 'adresse du site à compléter');
    const editeur = val('editeur', 'éditeur responsable à compléter');
    const assujetti = $('#assujetti').checked;
    const hebNom = val('hebNom', 'nom de l\'hébergeur à compléter');
    const hebAdresse = val('hebAdresse', 'adresse de l\'hébergeur à compléter');
    const bceNu = brut('bce').replace(/\D/g, '');

    return `
<h1>Mentions légales</h1>

<h2>Éditeur du site</h2>
<p>
  <strong>${nom}</strong>${forme ? ' — ' + ech(forme) : ''}<br>
  ${adresse}
</p>
<p>
  Numéro d'entreprise (BCE) : <strong>${bce}</strong><br>
  ${assujetti
    ? 'Numéro de TVA : <strong>BE ' + (bceNu ? ech(bceNu) : '—') + '</strong>'
    : 'Assujetti exempté de la TVA — régime de la franchise, art. 56<i>bis</i> du Code de la TVA'}<br>
  Registre des personnes morales : le numéro d'entreprise en tient lieu.
</p>
<p>
  E-mail : ${email}${tel ? '<br>Téléphone : ' + ech(tel) : ''}<br>
  Site : ${site}
</p>
<p>Éditeur responsable : ${editeur}</p>

<h2>Hébergement</h2>
<p>Le site est hébergé par ${hebNom}, ${hebAdresse}.</p>

<h2>Propriété intellectuelle</h2>
<p>
  L'ensemble des éléments de ce site — textes, images, mise en page, code —
  est protégé par le droit d'auteur. Toute reproduction, représentation ou
  adaptation, totale ou partielle, sans autorisation écrite préalable, est
  interdite.
</p>

<h2>Responsabilité</h2>
<p>
  Les informations publiées sont tenues à jour avec soin, sans garantie
  d'exhaustivité ni d'absence d'erreur. ${nom} ne peut être tenue responsable
  d'un dommage résultant de leur utilisation, ni du contenu des sites tiers
  vers lesquels des liens pointent.
</p>

<h2>Droit applicable</h2>
<p>
  Les présentes mentions sont régies par le droit belge. Tout litige relève
  de la compétence des cours et tribunaux de l'arrondissement du siège de
  l'entreprise.
</p>`.trim();
  }

  /* --------------------------------------------------------------------
     POLITIQUE DE CONFIDENTIALITE
     -------------------------------------------------------------------- */

  function politique() {
    const nom = val('nom', 'dénomination à compléter');
    const adresse = val('adresse', 'adresse à compléter').replace(/\n/g, '<br>');
    const email = val('email', 'e-mail à compléter');
    const dpo = brut('dpo');
    const horsUe = $('#horsUe').checked;

    const actifs = TRAITEMENTS.filter((t) => $('#' + t.id).checked);
    const lignes = actifs.map((t) => `
    <tr>
      <td>${ech(t.finalite)}</td>
      <td>${ech(t.quoi)}</td>
      <td>${ech(t.base)}</td>
      <td>${ech(t.duree)}</td>
    </tr>`).join('');

    return `
<h1>Politique de confidentialité</h1>

<p>
  Cette politique explique quelles données personnelles sont collectées sur ce
  site, pourquoi, combien de temps elles sont conservées, et quels droits vous
  pouvez exercer.
</p>

<h2>Responsable du traitement</h2>
<p>
  <strong>${nom}</strong><br>
  ${adresse}<br>
  E-mail : ${email}
</p>
${dpo ? `<p>Délégué à la protection des données : ${ech(dpo)}</p>` : ''}

<h2>Données traitées et pourquoi</h2>
${actifs.length ? `<table>
  <thead>
    <tr><th>Finalité</th><th>Données</th><th>Base légale</th><th>Conservation</th></tr>
  </thead>
  <tbody>${lignes}
  </tbody>
</table>` : '<p><mark>Aucun traitement sélectionné — cochez ce que fait votre site.</mark></p>'}

<h2>Qui reçoit ces données</h2>
<p>
  Les données ne sont ni vendues, ni louées, ni échangées. Elles sont
  accessibles aux personnes chargées de traiter votre demande, et aux
  prestataires techniques strictement nécessaires au fonctionnement du site —
  hébergement, envoi d'e-mails — qui agissent comme sous-traitants et sont
  liés par contrat.
</p>
${horsUe ? `
<h2>Transferts hors de l'Union européenne</h2>
<p>
  Certains prestataires sont établis hors de l'Union européenne. Ces
  transferts sont encadrés par les clauses contractuelles types adoptées par
  la Commission européenne, ou par une décision d'adéquation. Vous pouvez
  demander une copie de ces garanties à l'adresse indiquée ci-dessus.
</p>` : ''}

<h2>Vos droits</h2>
<p>Vous pouvez à tout moment demander :</p>
<ul>
  <li>l'<strong>accès</strong> à vos données et une copie de celles-ci ;</li>
  <li>la <strong>rectification</strong> d'une donnée inexacte ou incomplète ;</li>
  <li>l'<strong>effacement</strong> de vos données ;</li>
  <li>la <strong>limitation</strong> du traitement ;</li>
  <li>la <strong>portabilité</strong> des données que vous avez fournies ;</li>
  <li>l'<strong>opposition</strong> à un traitement fondé sur l'intérêt légitime ;</li>
  <li>le <strong>retrait de votre consentement</strong>, sans que cela remette en
      cause ce qui a été fait avant.</li>
</ul>
<p>
  Écrivez à ${email}. Une réponse vous parviendra dans le mois. Une preuve
  d'identité peut être demandée en cas de doute raisonnable.
</p>

<h2>Réclamation</h2>
<p>
  Si une réponse ne vous satisfait pas, vous pouvez introduire une réclamation
  auprès de l'Autorité de protection des données :<br>
  Rue de la Presse 35, 1000 Bruxelles — contact@apd-gba.be — +32 2 274 48 00 —
  www.autoriteprotectiondonnees.be
</p>

<h2>Cookies et traceurs</h2>
<p>
  Les cookies strictement nécessaires au fonctionnement du site sont déposés
  sans consentement, la loi le permet. Tous les autres — mesure d'audience,
  cartes, contenus de réseaux sociaux — ne sont déposés qu'après votre accord,
  et vous pouvez le retirer à tout moment. Le refus n'empêche pas la
  consultation du site.
</p>

<h2>Mise à jour</h2>
<p>
  Cette politique peut évoluer. La date de dernière mise à jour figure
  ci-dessous. Une modification substantielle vous sera signalée.
</p>
<p><em>Dernière mise à jour : <mark>date à compléter le jour de la publication</mark></em></p>`.trim();
  }

  /* --------------------------------------------------------------------
     RENDU ET ACTIONS
     -------------------------------------------------------------------- */

  function actualiser() {
    $('#documentML').innerHTML = mentionsLegales();
    $('#documentPC').innerHTML = politique();
  }

  function ongletActif() {
    return $('#ongletML').classList.contains('onglet--actif') ? 'ML' : 'PC';
  }

  function basculer(vers) {
    const ml = vers === 'ML';
    $('#ongletML').classList.toggle('onglet--actif', ml);
    $('#ongletPC').classList.toggle('onglet--actif', !ml);
    $('#ongletML').setAttribute('aria-selected', String(ml));
    $('#ongletPC').setAttribute('aria-selected', String(!ml));
    $('#documentML').hidden = !ml;
    $('#documentPC').hidden = ml;
  }

  function signaler(texte) {
    $('#etat').textContent = texte;
    setTimeout(() => { $('#etat').textContent = ''; }, 2600);
  }

  $('#ongletML').addEventListener('click', () => basculer('ML'));
  $('#ongletPC').addEventListener('click', () => basculer('PC'));
  $('#formulaire').addEventListener('input', actualiser);
  $('#formulaire').addEventListener('change', actualiser);

  $('#copier').addEventListener('click', async () => {
    const el = ongletActif() === 'ML' ? $('#documentML') : $('#documentPC');
    try {
      await navigator.clipboard.writeText(el.innerText);
      signaler('Texte copié.');
    } catch (e) {
      /* Le presse-papiers exige un contexte securise : en `file://` il est
         refuse. On selectionne alors le texte pour que Ctrl+C fonctionne. */
      const s = window.getSelection();
      const r = document.createRange();
      r.selectNodeContents(el);
      s.removeAllRanges();
      s.addRange(r);
      signaler('Texte sélectionné — faites Ctrl+C.');
    }
  });

  $('#telecharger').addEventListener('click', () => {
    const ml = ongletActif() === 'ML';
    const el = ml ? $('#documentML') : $('#documentPC');
    const titre = ml ? 'Mentions légales' : 'Politique de confidentialité';
    const page = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ech(titre)}</title>
<style>
  body { max-width: 46rem; margin: 0 auto; padding: 2.5rem 1.25rem;
         font-family: system-ui, sans-serif; line-height: 1.6; color: #14161a; }
  h1 { font-size: 1.9rem; } h2 { margin-top: 2rem; font-size: 1.15rem; }
  table { width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: .92rem; }
  th, td { padding: .5rem .6rem; text-align: left; vertical-align: top;
           border-bottom: 1px solid #e3e5e9; }
  mark { background: #fff3cd; }
</style>
</head>
<body>
${el.innerHTML}
</body>
</html>`;
    const blob = new Blob([page], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = ml ? 'mentions-legales.html' : 'politique-de-confidentialite.html';
    a.click();
    URL.revokeObjectURL(a.href);
    signaler('Fichier téléchargé.');
  });

  actualiser();
})();
