import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import NavBar from '../../components/NavBar.jsx'
import BadgeNiveau from '../../components/BadgeNiveau.jsx'
import Spinner from '../../components/Spinner.jsx'
import useEmployeStore from '../../stores/useEmployeStore.js'
import useNiveauStore from '../../stores/useNiveauStore.js'
import useCompetenceStore from '../../stores/useCompetenceStore.js'
import useToastStore from '../../stores/useToastStore.js'
import './Fiche.css'


const NIVEAUX = [
  { valeur: 1, label: '1 — Notions' },
  { valeur: 2, label: '2 — Débutant' },
  { valeur: 3, label: '3 — Intermédiaire' },
  { valeur: 4, label: '4 — Avancé' },
  { valeur: 5, label: '5 — Expert' },
]

/* Fiche détail d'un employé */
function FicheEmploye() {
  const { id }        = useParams()
  const navigate      = useNavigate()
  const employes      = useEmployeStore((state) => state.employes)
  const employe       = employes.find((e) => e.id === Number(id))
  const niveaux       = useNiveauStore((state) => state.niveaux)
  const ajouterNiveau  = useNiveauStore((state) => state.ajouterNiveau)
  const modifierNiveau = useNiveauStore((state) => state.modifierNiveau)
  const supprimerNiveau = useNiveauStore((state) => state.supprimerNiveau)
  const competences   = useCompetenceStore((state) => state.competences)
  const ajouterToast  = useToastStore((state) => state.ajouterToast)

  const [formulaireVisible,  setFormulaireVisible]  = useState(false)
  const [competenceChoisie,  setCompetenceChoisie]  = useState('')
  const [niveauChoisi,       setNiveauChoisi]       = useState('')
  const [erreurAttribution,  setErreurAttribution]  = useState(null)
  const [editingNiveauId,    setEditingNiveauId]    = useState(null)
  const [niveauEdite,        setNiveauEdite]        = useState('')
  const [confirmerRetraitId, setConfirmerRetraitId] = useState(null)
  const [enCoursAttribution, setEnCoursAttribution] = useState(false)
  const [enCoursValider,     setEnCoursValider]     = useState(false)
  const [enCoursRetrait,     setEnCoursRetrait]     = useState(false)

  const competencesEmploye = niveaux
    .filter((n) => n.employeId === Number(id))
    .map((n) => ({ ...n, competence: competences.find((c) => c.id === n.competenceId) }))
    .filter((n) => n.competence)

  const idsDejaAttribues = competencesEmploye.map((n) => n.competenceId)

  function attribuer(e) {
    e.preventDefault()
    const nomCompetence = competences.find((c) => c.id === Number(competenceChoisie))?.nom
    const labelNiveau   = NIVEAUX.find((n) => n.valeur === Number(niveauChoisi))?.label

    if (idsDejaAttribues.includes(Number(competenceChoisie))) {
      setErreurAttribution(`Cet employé possède déjà la compétence ${nomCompetence}. Utilise le bouton Modifier pour changer son niveau.`)
      return
    }

    setEnCoursAttribution(true)
    setTimeout(() => {
      ajouterNiveau({
        employeId:      Number(id),
        competenceId:   Number(competenceChoisie),
        niveau:         Number(niveauChoisi),
        dateEvaluation: new Date().toISOString().split('T')[0],
      })
      ajouterToast(`${nomCompetence} a été attribuée à ${employe.prenom} ${employe.nom} avec le niveau ${labelNiveau}.`)
      setErreurAttribution(null)
      setCompetenceChoisie('')
      setNiveauChoisi('')
      setFormulaireVisible(false)
      setEnCoursAttribution(false)
    }, 400)
  }

  if (!employe) {
    return (
      <div className="fiche-employe">
        <NavBar />
        <main className="fiche-employe__contenu">
          <p className="fiche-employe__introuvable">Employé introuvable.</p>
          <button className="fiche-employe__btn-retour" onClick={() => navigate('/employes')}>
            ← Retour à la liste
          </button>
        </main>
      </div>
    )
  }

  const dateFormatee = employe.dateArrivee
    ? new Date(employe.dateArrivee).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
    : '—'

  return (
    <div className="fiche-employe">
      <NavBar />

      <main className="fiche-employe__contenu">

        {/* Fil d'ariane */}
        <p className="fiche-employe__fil">
          <span className="fiche-employe__fil-lien" onClick={() => navigate('/employes')}>Employés</span>
          {' › '}{employe.prenom} {employe.nom}
        </p>

        {/* En-tête */}
        <div className="fiche-employe__entete">
          <div>
            <h1 className="fiche-employe__nom">{employe.prenom} {employe.nom}</h1>
            <span className={`fiche-employe__badge fiche-employe__badge--${employe.departement.toLowerCase()}`}>
              {employe.departement}
            </span>
          </div>
          <button className="fiche-employe__btn-modifier" onClick={() => navigate(`/employes/${employe.id}/modifier`)}>
            Modifier
          </button>
        </div>

        {/* Informations */}
        <div className="fiche-employe__infos">
          <div className="fiche-employe__ligne">
            <span className="fiche-employe__label">Adresse email</span>
            <span className="fiche-employe__valeur">{employe.email}</span>
          </div>
          <div className="fiche-employe__ligne">
            <span className="fiche-employe__label">Département</span>
            <span className="fiche-employe__valeur">{employe.departement || '—'}</span>
          </div>
          <div className="fiche-employe__ligne">
            <span className="fiche-employe__label">Date d'arrivée</span>
            <span className="fiche-employe__valeur">{dateFormatee}</span>
          </div>
        </div>

        {/* Section compétences */}
        <div className="fiche-employe__section-titre">Ses compétences</div>

        {competencesEmploye.length === 0 && !formulaireVisible && (
          <div className="fiche-employe__vide-bloc">
            <p className="fiche-employe__vide">Il n'a temporairement pas de compétences.</p>
            <button
              className="fiche-employe__btn-ajouter-competence"
              onClick={() => setFormulaireVisible(true)}
              disabled={competences.length === 0}
            >
              + Ajouter une compétence
            </button>
          </div>
        )}

        {competencesEmploye.length > 0 && (
          <div className="fiche-employe__competences">
            {competencesEmploye.map((n) => (
              <div key={n.id} className="fiche-employe__competence-item">
                <div className="fiche-employe__competence-info">
                  <span className="fiche-employe__competence-nom">{n.competence.nom}</span>
                  <span className="fiche-employe__competence-cat">{n.competence.categorie}</span>
                </div>

                {editingNiveauId === n.id ? (
                  /* Sélecteur de niveau inline */
                  <div className="fiche-employe__edit-inline">
                    <select
                      className="fiche-employe__select fiche-employe__select--petit"
                      value={niveauEdite}
                      onChange={(e) => setNiveauEdite(e.target.value)}
                    >
                      {NIVEAUX.map((nv) => (
                        <option key={nv.valeur} value={nv.valeur}>{nv.label}</option>
                      ))}
                    </select>
                    <button
                      className="fiche-employe__btn-enregistrer"
                      disabled={enCoursValider}
                      onClick={() => {
                        setEnCoursValider(true)
                        setTimeout(() => {
                          modifierNiveau(n.id, Number(niveauEdite))
                          ajouterToast(`Niveau de ${n.competence.nom} mis à jour.`)
                          setEditingNiveauId(null)
                          setEnCoursValider(false)
                        }, 400)
                      }}
                    >
                      {enCoursValider ? <><Spinner /> En cours…</> : 'Valider'}
                    </button>
                    <button
                      className="fiche-employe__btn-annuler-petit"
                      onClick={() => setEditingNiveauId(null)}
                    >
                      Annuler
                    </button>
                  </div>
                ) : (
                  /* Badge + boutons d'action */
                  <div className="fiche-employe__competence-actions">
                    <BadgeNiveau niveau={n.niveau} />
                    <button
                      className="fiche-employe__btn-icone"
                      title="Modifier le niveau"
                      onClick={() => { setEditingNiveauId(n.id); setNiveauEdite(n.niveau) }}
                    >
                      ✏️
                    </button>
                    <button
                      className="fiche-employe__btn-icone fiche-employe__btn-icone--rouge"
                      title="Retirer la compétence"
                      onClick={() => setConfirmerRetraitId(n.id)}
                    >
                      ❌
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Fenêtre de confirmation de retrait */}
        {confirmerRetraitId && (() => {
          const niveauConcerne = competencesEmploye.find((n) => n.id === confirmerRetraitId)
          return (
            <div className="fiche-employe__overlay" onClick={() => setConfirmerRetraitId(null)}>
              <div className="fiche-employe__modale" onClick={(e) => e.stopPropagation()}>
                <h2 className="fiche-employe__modale-titre">Retirer la compétence</h2>
                <p className="fiche-employe__modale-texte">
                  Êtes-vous sûr de vouloir retirer la compétence <strong>{niveauConcerne?.competence.nom}</strong> de la fiche de <strong>{employe.prenom} {employe.nom}</strong> ?
                </p>
                <div className="fiche-employe__modale-boutons">
                  <button className="fiche-employe__btn-annuler" onClick={() => setConfirmerRetraitId(null)}>Annuler</button>
                  <button
                    className="fiche-employe__btn-supprimer-confirmer"
                    disabled={enCoursRetrait}
                    onClick={() => {
                      setEnCoursRetrait(true)
                      setTimeout(() => {
                        supprimerNiveau(confirmerRetraitId)
                        ajouterToast(`${niveauConcerne?.competence.nom} a été retirée de la fiche.`)
                        setConfirmerRetraitId(null)
                        setEnCoursRetrait(false)
                      }, 400)
                    }}
                  >
                    {enCoursRetrait ? <><Spinner /> En cours…</> : 'Retirer'}
                  </button>
                </div>
              </div>
            </div>
          )
        })()}

        {/* Formulaire d'attribution */}
        {formulaireVisible ? (
          <form className="fiche-employe__form-attribution" onSubmit={attribuer}>
            <select
              className="fiche-employe__select"
              value={competenceChoisie}
              onChange={(e) => { setCompetenceChoisie(e.target.value); setErreurAttribution(null) }}
              required
            >
              <option value="">— Choisir une compétence —</option>
              {competences.map((c) => (
                <option key={c.id} value={c.id}>{c.nom} ({c.categorie})</option>
              ))}
            </select>

            {erreurAttribution && (
              <p className="fiche-employe__erreur-attribution">{erreurAttribution}</p>
            )}

            <select
              className="fiche-employe__select"
              value={niveauChoisi}
              onChange={(e) => setNiveauChoisi(e.target.value)}
              required
            >
              <option value="">— Choisir un niveau —</option>
              {NIVEAUX.map((n) => (
                <option key={n.valeur} value={n.valeur}>{n.label}</option>
              ))}
            </select>

            <div className="fiche-employe__form-boutons">
              <button
                type="button"
                className="fiche-employe__btn-annuler"
                onClick={() => { setFormulaireVisible(false); setCompetenceChoisie(''); setNiveauChoisi(''); setErreurAttribution(null) }}
              >
                Annuler
              </button>
              <button
                type="submit"
                className="fiche-employe__btn-attribuer"
                disabled={!competenceChoisie || !niveauChoisi || enCoursAttribution}
              >
                {enCoursAttribution ? <><Spinner /> En cours…</> : 'Attribuer'}
              </button>
            </div>
          </form>
        ) : competencesEmploye.length > 0 ? (
          <button
            className="fiche-employe__btn-ajouter-competence"
            onClick={() => setFormulaireVisible(true)}
            disabled={competences.length === 0}
          >
            + Ajouter une compétence
          </button>
        ) : null}

        {/* Section historique */}
        {competencesEmploye.length > 0 && (
          <>
            <div className="fiche-employe__section-titre">Historique des attributions</div>
            <table className="fiche-employe__historique-tableau">
              <thead>
                <tr>
                  <th>Compétence</th>
                  <th>Niveau</th>
                  <th>Date d'attribution</th>
                </tr>
              </thead>
              <tbody>
                {[...competencesEmploye]
                  .sort((a, b) => new Date(b.dateEvaluation) - new Date(a.dateEvaluation))
                  .map((n) => (
                    <tr key={n.id}>
                      <td className="fiche-employe__historique-nom">{n.competence.nom}</td>
                      <td><BadgeNiveau niveau={n.niveau} /></td>
                      <td className="fiche-employe__historique-date">
                        {n.dateEvaluation ? n.dateEvaluation.split('-').reverse().join('/') : '—'}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </>
        )}

      </main>
    </div>
  )
}

export default FicheEmploye
