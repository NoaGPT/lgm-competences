import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar.jsx'
import BadgeNiveau from '../components/BadgeNiveau.jsx'
import useEmployeStore from '../stores/useEmployeStore.js'
import useCompetenceStore from '../stores/useCompetenceStore.js'
import useNiveauStore from '../stores/useNiveauStore.js'
import './Dashboard.css'

const DEPARTEMENTS = ['Marketing', 'RH', 'Finance', 'Technique', 'Direction']

/* Tableau de bord — statistiques générales */
function Dashboard() {
  const navigate    = useNavigate()
  const employes    = useEmployeStore((state) => state.employes)
  const competences = useCompetenceStore((state) => state.competences)
  const niveaux     = useNiveauStore((state) => state.niveaux)

  return (
    <div className="dashboard">
      <NavBar />

      <main className="dashboard__contenu">

        <div className="dashboard__entete">
          <h1 className="dashboard__titre">Tableau de bord</h1>
          <p className="dashboard__sous-titre">Vue d'ensemble de l'entreprise LGM</p>
        </div>

        {/* 3 cartes de statistiques */}
        <div className="dashboard__cartes">

          <div className="dashboard__carte" onClick={() => navigate('/employes')}>
            <div className="dashboard__carte-icone dashboard__carte-icone--bleu">👥</div>
            <div className="dashboard__carte-chiffre">{employes.length}</div>
            <div className="dashboard__carte-label">Employés</div>
          </div>

          <div className="dashboard__carte" onClick={() => navigate('/competences')}>
            <div className="dashboard__carte-icone dashboard__carte-icone--or">🎯</div>
            <div className="dashboard__carte-chiffre">{competences.length}</div>
            <div className="dashboard__carte-label">Compétences</div>
          </div>

          <div className="dashboard__carte">
            <div className="dashboard__carte-icone dashboard__carte-icone--vert">⭐</div>
            <div className="dashboard__carte-chiffre">{niveaux.length}</div>
            <div className="dashboard__carte-label">Attributions</div>
          </div>

        </div>

        {/* Top 3 compétences */}
        <div className="dashboard__section-titre">Top 3 des compétences les plus répandues</div>

        <div className="dashboard__top3">
          {competences
            .map((c) => ({
              ...c,
              nbEmployes: niveaux.filter((n) => n.competenceId === c.id).length,
            }))
            .sort((a, b) => b.nbEmployes - a.nbEmployes)
            .slice(0, 3)
            .map((c, index) => (
              <div key={c.id} className="dashboard__top3-item">
                <span className="dashboard__top3-rang">#{index + 1}</span>
                <span className="dashboard__top3-nom">{c.nom}</span>
                <span className="dashboard__top3-cat">{c.categorie}</span>
                <span className="dashboard__top3-compte">
                  {c.nbEmployes} employé{c.nbEmployes > 1 ? 's' : ''}
                </span>
              </div>
            ))}
        </div>

        {/* Répartition par département */}
        <div className="dashboard__section-titre">Répartition par département</div>

        <div className="dashboard__departements">
          {DEPARTEMENTS.map((dept) => {
            const compte = employes.filter((e) => e.departement === dept).length
            return (
              <div key={dept} className="dashboard__dept-ligne">
                <span className={`dashboard__dept-badge dashboard__dept-badge--${dept.toLowerCase()}`}>
                  {dept}
                </span>
                <div className="dashboard__dept-barre-fond">
                  <div
                    className="dashboard__dept-barre-rempli"
                    style={{ width: employes.length > 0 ? `${(compte / employes.length) * 100}%` : '0%' }}
                  />
                </div>
                <span className="dashboard__dept-compte">{compte} employé{compte > 1 ? 's' : ''}</span>
              </div>
            )
          })}
        </div>

        {/* Dernières attributions */}
        <div className="dashboard__section-titre">Dernières attributions</div>

        {niveaux.length === 0 ? (
          <p className="dashboard__vide">Aucune attribution pour le moment.</p>
        ) : (
          <div className="dashboard__attributions">
            {[...niveaux]
              .sort((a, b) => new Date(b.dateEvaluation) - new Date(a.dateEvaluation))
              .slice(0, 5)
              .map((n) => {
                const employe    = employes.find((e) => e.id === n.employeId)
                const competence = competences.find((c) => c.id === n.competenceId)
                if (!employe || !competence) return null
                return (
                  <div
                    key={n.id}
                    className="dashboard__attribution-item"
                    onClick={() => navigate(`/employes/${employe.id}`)}
                  >
                    <div className="dashboard__attribution-employe">
                      {employe.prenom} {employe.nom}
                    </div>
                    <div className="dashboard__attribution-competence">{competence.nom}</div>
                    <BadgeNiveau niveau={n.niveau} />
                    <div className="dashboard__attribution-date">
                      {n.dateEvaluation ? n.dateEvaluation.split('-').reverse().join('/') : '—'}
                    </div>
                  </div>
                )
              })}
          </div>
        )}

      </main>
    </div>
  )
}

export default Dashboard
