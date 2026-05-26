import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from '../../components/NavBar.jsx'
import Spinner from '../../components/Spinner.jsx'
import useCompetenceStore from '../../stores/useCompetenceStore.js'
import useCategorieStore from '../../stores/useCategorieStore.js'
import useNiveauStore from '../../stores/useNiveauStore.js'
import useToastStore from '../../stores/useToastStore.js'
import './Liste.css'

/* Page liste des compétences groupées par catégorie */
function ListeCompetences() {
  const navigate            = useNavigate()
  const competences         = useCompetenceStore((state) => state.competences)
  const supprimerCompetence = useCompetenceStore((state) => state.supprimerCompetence)
  const categories          = useCategorieStore((state) => state.categories)
  const niveaux                       = useNiveauStore((state) => state.niveaux)
  const supprimerNiveauxParCompetence = useNiveauStore((state) => state.supprimerNiveauxParCompetence)
  const ajouterToast                  = useToastStore((state) => state.ajouterToast)

  const [confirmerSuppressionId, setConfirmerSuppressionId] = useState(null)
  const [enCoursSuppression,     setEnCoursSuppression]     = useState(false)
  const competenceASupprimer = competences.find((c) => c.id === confirmerSuppressionId)

  function validerSuppression() {
    const nom = competenceASupprimer?.nom
    setEnCoursSuppression(true)
    setTimeout(() => {
      supprimerNiveauxParCompetence(confirmerSuppressionId)
      supprimerCompetence(confirmerSuppressionId)
      setConfirmerSuppressionId(null)
      setEnCoursSuppression(false)
      ajouterToast(`La compétence "${nom}" a été supprimée avec succès.`)
    }, 400)
  }

  /* Grouper par catégorie dans l'ordre du store */
  const parCategorie = categories.reduce((acc, cat) => {
    const items = competences.filter((c) => c.categorie === cat.nom)
    if (items.length > 0) acc[cat.nom] = items
    return acc
  }, {})

  return (
    <div className="liste-competences">
      <NavBar />

      <main className="liste-competences__contenu">

        {/* En-tête */}
        <div className="liste-competences__entete">
          <div>
            <h1 className="liste-competences__titre">Compétences</h1>
            <p className="liste-competences__sous-titre">{competences.length} compétence{competences.length > 1 ? 's' : ''}</p>
          </div>
          <button className="liste-competences__btn-ajouter" onClick={() => navigate('/competences/nouvelle')}>
            + Ajouter une compétence
          </button>
        </div>

        {/* Sections par catégorie */}
        {Object.entries(parCategorie).map(([categorie, items]) => (
          <section key={categorie} className="liste-competences__section">
            <div className="liste-competences__categorie-entete">
              <h2 className="liste-competences__categorie-titre">{categorie}</h2>
              <span className="liste-competences__categorie-compte">{items.length}</span>
            </div>

            <table className="liste-competences__tableau">
              <thead>
                <tr>
                  <th>Nom de la compétence</th>
                  <th>Catégorie</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((competence) => (
                  <tr key={competence.id}>
                    <td
                      className="liste-competences__nom liste-competences__nom--lien"
                      onClick={() => navigate(`/competences/${competence.id}`)}
                    >
                      {competence.nom}
                      <span className="liste-competences__employes-count">
                        {niveaux.filter((n) => n.competenceId === competence.id).length} employé{niveaux.filter((n) => n.competenceId === competence.id).length > 1 ? 's' : ''}
                      </span>
                    </td>
                    <td>
                      <span className={`liste-competences__badge liste-competences__badge--${competence.categorie.toLowerCase()}`}>
                        {competence.categorie}
                      </span>
                    </td>
                    <td className="liste-competences__actions">
                      <button
                        className="liste-competences__btn-supprimer"
                        onClick={() => setConfirmerSuppressionId(competence.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}

      </main>

      {/* Fenêtre de confirmation */}
      {confirmerSuppressionId && (
        <div className="liste-competences__overlay" onClick={() => setConfirmerSuppressionId(null)}>
          <div className="liste-competences__modale" onClick={(e) => e.stopPropagation()}>
            <h2 className="liste-competences__modale-titre">Confirmer la suppression</h2>
            <p className="liste-competences__modale-texte">
              Êtes-vous sûr de vouloir supprimer la compétence{' '}
              <strong>{competenceASupprimer?.nom}</strong> ? Cette action est irréversible.
            </p>
            <div className="liste-competences__modale-boutons">
              <button className="liste-competences__btn-annuler" onClick={() => setConfirmerSuppressionId(null)}>
                Annuler
              </button>
              <button className="liste-competences__btn-supprimer-confirmer" onClick={validerSuppression} disabled={enCoursSuppression}>
                {enCoursSuppression ? <><Spinner /> En cours…</> : 'Supprimer définitivement'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default ListeCompetences
