import { useNavigate, useParams } from 'react-router-dom'
import NavBar from '../../components/NavBar.jsx'
import BadgeNiveau from '../../components/BadgeNiveau.jsx'
import useCompetenceStore from '../../stores/useCompetenceStore.js'
import useNiveauStore from '../../stores/useNiveauStore.js'
import useEmployeStore from '../../stores/useEmployeStore.js'
import './Fiche.css'


/* Fiche détail d'une compétence */
function FicheCompetence() {
  const { id }        = useParams()
  const navigate      = useNavigate()
  const competences   = useCompetenceStore((state) => state.competences)
  const competence    = competences.find((c) => c.id === Number(id))
  const niveaux       = useNiveauStore((state) => state.niveaux)
  const employes      = useEmployeStore((state) => state.employes)

  if (!competence) {
    return (
      <div className="fiche-competence">
        <NavBar />
        <main className="fiche-competence__contenu">
          <p className="fiche-competence__introuvable">Compétence introuvable.</p>
          <button className="fiche-competence__btn-retour" onClick={() => navigate('/competences')}>
            ← Retour à la liste
          </button>
        </main>
      </div>
    )
  }

  /* Employés qui ont cette compétence, triés du niveau le plus élevé au plus bas */
  const emploeysAvecNiveau = niveaux
    .filter((n) => n.competenceId === Number(id))
    .map((n) => ({ ...n, employe: employes.find((e) => e.id === n.employeId) }))
    .filter((n) => n.employe)
    .sort((a, b) => {
      if (b.niveau !== a.niveau) return b.niveau - a.niveau
      return `${a.employe.prenom} ${a.employe.nom}`.localeCompare(`${b.employe.prenom} ${b.employe.nom}`)
    })

  return (
    <div className="fiche-competence">
      <NavBar />

      <main className="fiche-competence__contenu">

        {/* Fil d'ariane */}
        <p className="fiche-competence__fil">
          <span className="fiche-competence__fil-lien" onClick={() => navigate('/competences')}>Compétences</span>
          {' › '}{competence.nom}
        </p>

        {/* En-tête */}
        <div className="fiche-competence__entete">
          <div>
            <h1 className="fiche-competence__nom">{competence.nom}</h1>
            <span className={`fiche-competence__badge fiche-competence__badge--${competence.categorie.toLowerCase()}`}>
              {competence.categorie}
            </span>
          </div>
          <button
            className="fiche-competence__btn-modifier"
            onClick={() => navigate(`/competences/${competence.id}/modifier`)}
          >
            Modifier
          </button>
        </div>

        {/* Description */}
        {competence.description && (
          <p className="fiche-competence__description">{competence.description}</p>
        )}

        {/* Section employés */}
        <div className="fiche-competence__section-titre">
          Employés qui maîtrisent cette compétence
          <span className="fiche-competence__section-compte">{emploeysAvecNiveau.length}</span>
        </div>

        {emploeysAvecNiveau.length === 0 ? (
          <p className="fiche-competence__vide">Aucun employé ne possède encore cette compétence.</p>
        ) : (
          <table className="fiche-competence__tableau">
            <thead>
              <tr>
                <th>Prénom Nom</th>
                <th>Département</th>
                <th>Niveau de maîtrise</th>
              </tr>
            </thead>
            <tbody>
              {emploeysAvecNiveau.map((n) => (
                <tr
                  key={n.id}
                  className="fiche-competence__ligne-cliquable"
                  onClick={() => navigate(`/employes/${n.employe.id}`)}
                >
                  <td className="fiche-competence__employe-nom">
                    {n.employe.prenom} {n.employe.nom}
                  </td>
                  <td>
                    <span className={`fiche-competence__dept-badge fiche-competence__dept-badge--${n.employe.departement.toLowerCase()}`}>
                      {n.employe.departement}
                    </span>
                  </td>
                  <td>
                    <BadgeNiveau niveau={n.niveau} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </main>
    </div>
  )
}

export default FicheCompetence
