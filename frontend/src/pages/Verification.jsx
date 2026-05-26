import NavBar from '../components/NavBar.jsx'
import useEmployeStore from '../stores/useEmployeStore.js'
import useCompetenceStore from '../stores/useCompetenceStore.js'
import './Verification.css'

/* Page temporaire — vérifie que toutes les données sont bien présentes */
function Verification() {
  const employes    = useEmployeStore((state) => state.employes)
  const competences = useCompetenceStore((state) => state.competences)

  return (
    <div className="verif">
      <NavBar />

      <main className="verif__contenu">
        <h1 className="verif__titre">Vérification des données</h1>

        <div className="verif__colonnes">

          {/* Colonne Employés */}
          <section className="verif__colonne">
            <h2 className="verif__sous-titre">
              Employés
              <span className="verif__compte">{employes.length}</span>
            </h2>
            <ul className="verif__liste">
              {employes.map((e) => (
                <li key={e.id} className="verif__item">
                  <span className="verif__item-nom">{e.prenom} {e.nom}</span>
                  <span className="verif__item-detail">{e.departement} · {e.email}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Colonne Compétences */}
          <section className="verif__colonne">
            <h2 className="verif__sous-titre">
              Compétences
              <span className="verif__compte">{competences.length}</span>
            </h2>
            <ul className="verif__liste">
              {competences.map((c) => (
                <li key={c.id} className="verif__item">
                  <span className="verif__item-nom">{c.nom}</span>
                  <span className="verif__item-detail">{c.categorie}</span>
                </li>
              ))}
            </ul>
          </section>

        </div>
      </main>
    </div>
  )
}

export default Verification
