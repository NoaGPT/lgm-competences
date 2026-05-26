# TODO.md — Plan d'implémentation LGM Compétences

> Dernière mise à jour : 18-05-2026
> Organisé par journée. Phase 1 = prompts complets. Phase 2 = prompts partiels [___]. Phase 3-4 = objectifs.

---

## Légende

- `[ ]` À faire
- `[~]` En cours
- `[x]` Terminé et validé par Noa

---

## SEMAINE 1 — 18-22 mai 2026 — Données en mémoire (Phase 1)

---

### J01 — Lundi 18 mai — Formation IA + Page d'accueil

**J01-A** `[ ]` — Découverte de l'IA et du vibe coding

> 📋 **Prompt complet — Noa copie-colle tel quel :**
> ```
> Bonjour ! Je m'appelle Noa et je commence mon stage aujourd'hui chez LGM.
> C'est la première fois que j'utilise une IA pour créer une application.
> Peux-tu m'expliquer en 3 phrases simples comment on va travailler ensemble
> pendant ce stage, et me dire ce que je dois faire pour commencer ?
> ```

---

**J01-B** `[ ]` — Création du projet et page d'accueil

> 📋 **Prompt complet — Noa copie-colle tel quel :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Je veux créer une application web pour gérer les compétences des employés.
> Peux-tu créer le projet de base avec une page d'accueil qui affiche
> "Gestion des compétences — LGM" et une barre de navigation avec
> les liens : Accueil, Employés, Compétences ?
> ```

---

### J02 — Mardi 19 mai — CRUD Employé : Créer + Lister

**J02-A** `[ ]` — Page liste des employés avec données de test

> 📋 **Prompt complet — Noa copie-colle tel quel :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> L'application a une page d'accueil et une barre de navigation.
> Je veux créer la page "Employés" qui affiche une liste avec ces 5 personnes :
> Marie Dubois (RH), Thomas Martin (Technique), Sophie Bernard (Marketing),
> Lucas Petit (Finance), Emma Leroy (Direction).
> Pour chaque personne, je veux voir son nom, son département,
> et deux boutons : "Voir" et "Supprimer".
> ```

---

**J02-B** `[ ]` — Formulaire de création d'un employé

> 📋 **Prompt complet — Noa copie-colle tel quel :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> La liste des employés est prête.
> Ajoute un bouton "Ajouter un employé" au-dessus de la liste.
> Ce bouton doit ouvrir un formulaire avec les champs :
> Prénom*, Nom*, Email*, Département* (liste déroulante :
> Marketing / RH / Finance / Technique / Direction), Date d'arrivée*.
> Quand je clique "Enregistrer", le nouvel employé doit apparaître dans la liste.
> ```

---

### J03 — Mercredi 20 mai — CRUD Employé : Voir + Modifier + Supprimer + Recherche

**J03-A** `[ ]` — Fiche détail d'un employé

> 📋 **Prompt complet — Noa copie-colle tel quel :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> La liste des employés fonctionne bien.
> Je veux que quand je clique sur "Voir" d'un employé, j'arrive sur une page
> qui affiche toutes ses informations : Prénom, Nom, Email, Département,
> Date d'arrivée. Il doit aussi y avoir un bouton "Modifier"
> et un bouton "Retour à la liste".
> ```

---

**J03-B** `[ ]` — Modifier + Supprimer + Barre de recherche

> 📋 **Prompt complet — Noa copie-colle tel quel :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> La fiche employé est en place. Je veux trois choses :
> (1) Le bouton "Modifier" doit ouvrir un formulaire pré-rempli
>     avec les informations de l'employé.
> (2) Le bouton "Supprimer" doit demander une confirmation :
>     "Êtes-vous sûr de vouloir supprimer [nom] ? Cette action est irréversible."
>     avec un bouton Annuler et un bouton Supprimer en rouge.
> (3) Une barre de recherche en haut de la liste des employés
>     pour filtrer par nom ou prénom en temps réel.
> ```

---

### J04 — Jeudi 21 mai — CRUD Compétence : Créer + Lister + Voir

**J04-A** `[ ]` — Page liste des compétences groupées par catégorie

> 📋 **Prompt complet — Noa copie-colle tel quel :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Le module Employés fonctionne. Je veux maintenant créer la page "Compétences"
> qui affiche les compétences regroupées par catégorie.
> Les compétences de départ sont :
> - Bureautique : Excel, PowerPoint, Word
> - Technique : JavaScript, Python
> - Communication : Communication orale
> - Management : Gestion de projet
> - Langue : Anglais, Espagnol
> Pour chaque compétence, afficher son nom et un bouton "Voir".
> ```

---

**J04-B** `[ ]` — Créer une compétence + fiche compétence

> 📋 **Prompt complet — Noa copie-colle tel quel :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> La liste des compétences est prête. Je veux :
> (1) Un bouton "Ajouter une compétence" avec un formulaire :
>     Nom*, Catégorie* (liste déroulante), Description (texte libre).
> (2) Quand je clique "Voir" sur une compétence, une page qui affiche
>     son nom, sa catégorie et sa description,
>     avec un bouton "Modifier" et un bouton "Retour".
> ```

---

## SEMAINE 2 — 25-29 mai 2026 — Attributions + Tests (Phase 2)

> ⚠️ **Phase 2 — Prompts partiels.** Noa doit compléter les [___] avant d'envoyer.

---

### J05 — Lundi 25 mai — CRUD Compétence : Modifier + Supprimer

**J05-A** `[ ]` — Modifier une compétence

> 📋 **Prompt partiel — Noa complète les [___] :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Sur la fiche d'une compétence, je veux ajouter un bouton "Modifier"
> qui ouvre un formulaire pré-rempli pour changer [le nom / la catégorie / la description].
> Une fois validé, les modifications doivent apparaître sur [___].
> ```

---

**J05-B** `[ ]` — Supprimer une compétence

> 📋 **Prompt partiel — Noa complète les [___] :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Je veux pouvoir supprimer une compétence avec une confirmation avant suppression,
> comme on l'a fait pour [___].
> Si la compétence est déjà attribuée à un employé,
> elle doit être [___] de ses compétences automatiquement.
> ```

---

### J06 — Mardi 26 mai — Attribution de compétences à un employé

**J06-A** `[ ]` — Formulaire d'attribution d'une compétence

> 📋 **Prompt partiel — Noa complète les [___] :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Sur la fiche d'un employé, je veux ajouter une section "Ses compétences"
> avec un bouton "Attribuer une compétence".
> Ce bouton doit ouvrir un formulaire avec :
> une liste déroulante pour choisir [___],
> et une liste pour choisir le niveau de [1 (Notions) à 5 (Expert)].
> ```

---

**J06-B** `[ ]` — Affichage des compétences attribuées

> 📋 **Prompt partiel — Noa complète les [___] :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Une fois une compétence attribuée, elle doit apparaître dans la section
> "Ses compétences" de la fiche employé avec son [nom] et son [niveau].
> Ajoute aussi [___] d'attribution.
> ```

---

### J07 — Mercredi 27 mai — Modifier + Retirer une attribution

**J07-A** `[ ]` — Modifier le niveau d'une compétence attribuée

> 📋 **Prompt partiel — Noa complète les [___] :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Sur la fiche d'un employé, à côté de chaque compétence attribuée,
> je veux un bouton "Modifier" pour changer [le niveau] de cette compétence.
> La modification doit être [___] immédiatement.
> ```

---

**J07-B** `[ ]` — Retirer une compétence d'un employé

> 📋 **Prompt partiel — Noa complète les [___] :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Je veux aussi un bouton "Retirer" à côté de chaque compétence sur la fiche employé,
> avec une confirmation : "Êtes-vous sûr de vouloir retirer [compétence] de [employé] ?"
> Deux boutons : [___] et "Retirer" en rouge.
> ```

---

### J08 — Jeudi 28 mai — Tests complets semaines 1-2

**J08-A** `[ ]` — Test de bout en bout

> 📋 **Prompt partiel — Noa complète les [___] :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Je veux faire un test complet de l'application. Vérifie que je peux :
> (1) Créer, voir, modifier et supprimer un employé,
> (2) Créer, voir, modifier et supprimer une compétence,
> (3) Attribuer une compétence à un employé avec un niveau,
>     et [modifier / retirer] cette attribution.
> Est-ce que tu peux corriger ce qui ne fonctionne pas ?
> ```

---

**J08-B** `[x]` — Révision visuelle

> 📋 **Prompt partiel — Noa complète les [___] :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> L'application fonctionne. Je veux améliorer l'apparence :
> (1) Les boutons "Supprimer" doivent être en rouge,
> (2) Les messages de succès après une action doivent être en vert,
> (3) [Describe ici ce qui te semble mal présenté visuellement].
> ```

---

## SEMAINE 3 — 1-5 juin 2026 — Base de données réelle + Fonctionnalités avancées (Phase 3)

> ⚠️ **NOTE J09 :** Claude Code met à jour le docker-compose.yml pour ajouter PostgreSQL + l'API et migre les données silencieusement — sans intervention du tuteur ni de Noa. Docker tourne déjà depuis J01-B.
> En phase 3, Noa rédige ses propres prompts. Des modèles sont fournis en cas de blocage.

---

### J09 — Lundi 1 juin — Migration BDD + Tableau de bord

**J09-A** `[ ]` — Migration silencieuse vers la base de données réelle

> 🔧 **Action automatique — Claude Code fait tout, Noa ne fait rien, le tuteur ne fait rien.**
> Mettre à jour `docker-compose.yml` pour ajouter PostgreSQL + l'API backend (Docker tourne déjà depuis J01-B).
> Relancer `docker-compose up -d`, exécuter les migrations, migrer les données depuis mockData.js.
> Une fois fait, dire à Noa :
> *"J'ai fait quelque chose en coulisses. Recharge la page, crée un employé,
> ferme le navigateur et rouvre-le. Qu'est-ce que tu remarques ?"*

---

**J09-B** `[ ]` — Tableau de bord avec statistiques

> 📝 **Objectif — Noa rédige son propre prompt :**
> Créer la page d'accueil avec des statistiques : nombre total d'employés,
> nombre de compétences, nombre d'attributions, et les compétences les plus répandues.
>
> 💡 **Modèle si Noa est bloqué·e :**
> ```
> Bonjour ! Je suis Noa, en stage chez LGM.
> Je veux créer un tableau de bord sur la page d'accueil qui affiche :
> le nombre total d'employés, le nombre total de compétences,
> et les 3 compétences que le plus d'employés possèdent.
> ```

---

### J10 — Mardi 2 juin — Vue par compétence + Filtres

**J10-A** `[ ]` — Fiche compétence : liste des employés qui la possèdent

> 📝 **Objectif — Noa rédige son propre prompt :**
> Sur la fiche d'une compétence, afficher tous les employés qui la possèdent,
> triés du niveau le plus élevé au plus bas.
>
> 💡 **Modèle si Noa est bloqué·e :**
> ```
> Bonjour ! Je suis Noa. Sur la page d'une compétence, je veux voir
> la liste de tous les employés qui ont cette compétence,
> avec leur niveau, triés du plus expert au plus débutant.
> ```

---

**J10-B** `[ ]` — Filtres sur la liste des employés

> 📝 **Objectif — Noa rédige son propre prompt :**
> Ajouter un filtre par département et un filtre par compétence sur la liste des employés.
> Les deux filtres doivent pouvoir être combinés. Bouton "Réinitialiser" quand un filtre est actif.
>
> 💡 **Modèle si Noa est bloqué·e :**
> ```
> Bonjour ! Je suis Noa. Je veux ajouter des filtres sur la page des employés :
> une liste déroulante "Département" et une liste déroulante "Compétence".
> Quand je sélectionne un filtre, la liste se met à jour automatiquement.
> Un bouton "Réinitialiser" doit apparaître quand un filtre est actif.
> ```

---

### J11 — Mercredi 3 juin — Badges visuels de niveau

**J11-A** `[ ]` — Badges colorés + étoiles

> 📝 **Objectif — Noa rédige son propre prompt :**
> Remplacer les niveaux en chiffres par des badges colorés avec des étoiles.
> Règle : niveau 1-2 = rouge + ⭐☆☆☆☆, niveau 3 = orange + ⭐⭐⭐☆☆, niveau 4-5 = vert + ⭐⭐⭐⭐⭐
>
> 💡 **Modèle si Noa est bloqué·e :**
> ```
> Bonjour ! Je suis Noa. Je veux changer l'affichage des niveaux de compétence.
> Au lieu d'afficher juste un chiffre, je veux un badge coloré avec des étoiles :
> niveau 1 ou 2 = badge rouge, niveau 3 = badge orange, niveau 4 ou 5 = badge vert.
> Afficher le bon nombre d'étoiles pleines sur 5.
> ```

---

### J12 — Jeudi 4 juin — Toasts + Indicateurs de chargement

**J12-A** `[ ]` — Notifications toasts

> 📝 **Objectif — Noa rédige son propre prompt :**
> Messages flottants en haut à droite après chaque action, qui disparaissent après 3 secondes.
> Vert = succès, rouge = erreur.
>
> 💡 **Modèle si Noa est bloqué·e :**
> ```
> Bonjour ! Je suis Noa. Je veux que des petits messages apparaissent
> en haut à droite de l'écran et disparaissent tout seuls après 3 secondes :
> un message vert quand une action réussit, un message rouge quand il y a une erreur.
> ```

---

**J12-B** `[ ]` — Indicateurs de chargement

> 📝 **Objectif — Noa rédige son propre prompt :**
> Ajouter un spinner (cercle qui tourne) pendant les opérations de sauvegarde ou de chargement.
>
> 💡 **Modèle si Noa est bloqué·e :**
> ```
> Bonjour ! Je suis Noa. Je veux qu'un cercle de chargement apparaisse
> pendant que l'application sauvegarde ou charge des données,
> et disparaisse automatiquement une fois que c'est prêt.
> ```

---

## SEMAINE 4 — 8-12 juin 2026 — Finitions + Livraison (Phase 4)

> En phase 4, Noa rédige tous ses prompts seul·e. Intervenir uniquement si Noa est bloqué·e.

---

### J13 — Lundi 8 juin — Export CSV

**J13-A** `[ ]` — Bouton export CSV sur la liste des employés

> 📝 **Objectif :**
> Bouton "⬇ Exporter en CSV" qui télécharge un fichier avec : prénom, nom, email,
> département, et toutes les compétences avec leurs niveaux.
> Nom du fichier : `employes_AAAA-MM-JJ.csv`

---

### J14 — Mardi 9 juin — Administration + Historique

**J14-A** `[ ]` — Page Administration : gérer les catégories de compétences

> 📝 **Objectif :**
> Créer la page /admin/categories permettant d'ajouter, renommer et supprimer
> des catégories de compétences.

---

**J14-B** `[ ]` — Historique des compétences par employé

> 📝 **Objectif :**
> Sur la fiche d'un employé, afficher l'historique complet : toutes les compétences
> attribuées avec leur date d'attribution et leur niveau au moment de l'attribution.

---

### J15 — Mercredi 10 juin — Tests finaux + UX

**J15-A** `[ ]` — Test de bout en bout de toute l'application

> 📝 **Objectif :**
> Parcourir toutes les pages et fonctionnalités.
> Corriger les bugs visuels ou fonctionnels restants.

---

**J15-B** `[ ]` — Améliorations UX suggérées par Noa

> 📝 **Objectif :**
> Demander à Noa ce qu'il·elle voudrait améliorer dans l'interface.
> Implémenter 2-3 améliorations simples choisies par Noa.

---

### J16 — Jeudi 11 juin — Documentation + Livraison

**J16-A** `[ ]` — Guide utilisateur (page /aide)

> 📝 **Objectif :**
> Créer la page /aide avec un guide simple : comment créer un employé,
> attribuer une compétence, utiliser les filtres, exporter les données.

---

**J16-B** `[ ]` — Présentation finale

> 📝 **Objectif :**
> Préparer une démo de l'application complète.
> Noa présente ce qu'il·elle a construit pendant le stage.

---

## Hors scope v1

- Gestion des droits et rôles (un seul compte admin)
- Interface mobile native
- Notifications par email
- Intégration SSO / Active Directory
- Import CSV en masse d'employés

---

## Contraintes techniques

- React + Vite (simplicité maximale pour un prototype pédagogique)
- Données en mémoire semaines 1-2, PostgreSQL via Docker semaines 3-4
- Commentaires en français dans le code
- Pas de tests unitaires
- Solution la plus simple qui fonctionne, pas la plus optimisée
