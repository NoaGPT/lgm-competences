# LGM — Gestion des Compétences

Application web interne permettant à LGM de gérer les compétences de ses collaborateurs. Elle offre un suivi complet des employés, de leurs compétences et de leurs niveaux de maîtrise.

---

## Fonctionnalités

- **Authentification** — connexion sécurisée avec email et mot de passe
- **Tableau de bord** — statistiques générales, top 3 des compétences, répartition par département
- **Gestion des employés** — créer, consulter, modifier et supprimer des employés
- **Gestion des compétences** — créer, consulter, modifier et supprimer des compétences par catégorie
- **Attribution de compétences** — attribuer une compétence à un employé avec un niveau de 1 (Notions) à 5 (Expert)
- **Badges visuels** — affichage des niveaux avec étoiles et badges colorés (Débutant / Intermédiaire / Avancé / Expert)
- **Historique** — historique des attributions de compétences par employé
- **Recherche et filtres** — recherche par nom, filtre par département et par compétence
- **Export CSV** — téléchargement de la liste des employés avec leurs compétences au format CSV
- **Administration** — gestion des catégories de compétences (ajout, renommage, suppression)
- **Guide d'utilisation** — FAQ interactive intégrée à l'application

---

## Technologies

| Couche | Technologie |
|--------|------------|
| Interface | React 18 |
| Gestion des données | Zustand |
| Style | CSS Vanilla (variables CSS, thème sombre) |
| Icônes | Lucide React |
| Serveur de développement | Vite |
| Conteneurisation | Docker / Docker Compose |

---

## Démarrer le projet

### Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et lancé

### Lancement

```bash
docker-compose up -d
```

L'application est accessible à l'adresse : **http://localhost:5173**

### Compte de connexion

| Champ | Valeur |
|-------|--------|
| Email | admin@lgm.fr |
| Mot de passe | admin123 |

### Arrêter l'application

```bash
docker-compose down
```

---

## Structure du projet

```
lgm-competences/
├── docker-compose.yml       # Configuration Docker
├── frontend/                # Application React
│   └── src/
│       ├── pages/           # Pages de l'application
│       ├── components/      # Composants réutilisables
│       ├── stores/          # Stores Zustand
│       └── data/            # Données de test
└── README.md
```

---

*Projet pédagogique — LGM 2026*
