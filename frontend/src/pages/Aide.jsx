import { useState } from 'react'
import NavBar from '../components/NavBar.jsx'
import './Aide.css'

const FAQ = [
  {
    section: 'Se connecter',
    questions: [
      {
        q: 'Comment me connecter à l\'application ?',
        r: 'Sur la page d\'accueil, clique sur "Se connecter". Saisis l\'adresse email admin@lgm.fr et le mot de passe admin123, puis clique sur "Se connecter".',
      },
      {
        q: 'Que faire si je ne peux pas cliquer sur "Se connecter" ?',
        r: 'Le bouton est grisé tant que les deux champs sont vides. Vérifie que tu as bien saisi l\'email et le mot de passe.',
      },
    ],
  },
  {
    section: 'Ajouter un employé',
    questions: [
      {
        q: 'Comment ajouter un nouvel employé ?',
        r: 'Dans le menu en haut, clique sur "Employés", puis sur le bouton vert "+ Ajouter un employé". Remplis le prénom, le nom et l\'email (obligatoires), puis clique sur "Créer".',
      },
      {
        q: 'Quels champs sont obligatoires pour créer un employé ?',
        r: 'Le prénom, le nom et l\'adresse email sont obligatoires. Le département et la date d\'arrivée sont facultatifs.',
      },
      {
        q: 'Comment modifier les informations d\'un employé ?',
        r: 'Clique sur "Voir" dans la liste des employés pour accéder à sa fiche, puis clique sur le bouton bleu "Modifier" en haut à droite.',
      },
      {
        q: 'Comment supprimer un employé ?',
        r: 'Dans la liste des employés, clique sur "Supprimer" à droite de l\'employé. Une fenêtre de confirmation apparaît — clique sur "Supprimer définitivement" pour confirmer.',
      },
    ],
  },
  {
    section: 'Ajouter une compétence',
    questions: [
      {
        q: 'Comment créer une nouvelle compétence ?',
        r: 'Dans le menu en haut, clique sur "Compétences", puis sur "+ Ajouter une compétence". Saisis le nom et choisis une catégorie (obligatoires), puis clique sur "Créer la compétence".',
      },
      {
        q: 'Quelles sont les catégories disponibles ?',
        r: 'Les catégories sont : Bureautique, Technique, Communication, Management et Langue. Tu peux en ajouter dans la page "Administration".',
      },
      {
        q: 'Comment modifier ou supprimer une compétence ?',
        r: 'Clique sur le nom de la compétence dans la liste pour accéder à sa fiche. Tu y trouveras le bouton "Modifier". Pour supprimer, utilise le bouton rouge "Supprimer" dans la liste.',
      },
    ],
  },
  {
    section: 'Attribuer une compétence',
    questions: [
      {
        q: 'Comment attribuer une compétence à un employé ?',
        r: 'Va sur la fiche d\'un employé (clique sur "Voir" dans la liste), puis clique sur "+ Ajouter une compétence". Choisis la compétence et le niveau (1 à 5), puis clique sur "Attribuer".',
      },
      {
        q: 'Que signifient les niveaux de 1 à 5 ?',
        r: 'Niveau 1 = Notions, Niveau 2 = Débutant, Niveau 3 = Intermédiaire, Niveau 4 = Avancé, Niveau 5 = Expert.',
      },
      {
        q: 'Comment modifier le niveau d\'une compétence déjà attribuée ?',
        r: 'Sur la fiche de l\'employé, clique sur le crayon ✏️ à droite de la compétence. Choisis le nouveau niveau dans la liste déroulante, puis clique sur "Valider".',
      },
      {
        q: 'Comment retirer une compétence d\'un employé ?',
        r: 'Sur la fiche de l\'employé, clique sur la croix ❌ à droite de la compétence. Une fenêtre de confirmation apparaît — clique sur "Retirer" pour confirmer.',
      },
    ],
  },
  {
    section: 'Utiliser les filtres',
    questions: [
      {
        q: 'Comment filtrer la liste des employés par département ?',
        r: 'En haut de la liste des employés, utilise la liste déroulante "Tous les départements" pour choisir un département. La liste se met à jour automatiquement.',
      },
      {
        q: 'Comment filtrer les employés par compétence ?',
        r: 'En haut de la liste des employés, utilise la liste déroulante "Toutes les compétences" pour choisir une compétence. Seuls les employés qui possèdent cette compétence s\'affichent.',
      },
      {
        q: 'Peut-on combiner plusieurs filtres en même temps ?',
        r: 'Oui ! Tu peux activer le filtre par département et le filtre par compétence en même temps. Clique sur "Réinitialiser les filtres" pour tout effacer.',
      },
      {
        q: 'Comment rechercher un employé par son nom ?',
        r: 'Utilise la barre de recherche en haut de la liste des employés. Tape le prénom ou le nom — la liste se filtre automatiquement à chaque lettre.',
      },
    ],
  },
]

function Aide() {
  const [ouvert, setOuvert] = useState(null)

  function basculer(cle) {
    setOuvert(ouvert === cle ? null : cle)
  }

  return (
    <div className="aide">
      <NavBar />

      <main className="aide__contenu">

        <div className="aide__entete">
          <h1 className="aide__titre">Guide d'utilisation</h1>
          <p className="aide__sous-titre">Toutes les réponses pour utiliser l'application LGM</p>
        </div>

        {FAQ.map((bloc) => (
          <section key={bloc.section} className="aide__section">
            <h2 className="aide__section-titre">{bloc.section}</h2>
            <div className="aide__questions">
              {bloc.questions.map((item, i) => {
                const cle = `${bloc.section}-${i}`
                const estOuvert = ouvert === cle
                return (
                  <div key={cle} className={`aide__item${estOuvert ? ' aide__item--ouvert' : ''}`}>
                    <button className="aide__question" onClick={() => basculer(cle)}>
                      <span>{item.q}</span>
                      <span className="aide__chevron">{estOuvert ? '▲' : '▼'}</span>
                    </button>
                    {estOuvert && (
                      <p className="aide__reponse">{item.r}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        ))}

      </main>
    </div>
  )
}

export default Aide
