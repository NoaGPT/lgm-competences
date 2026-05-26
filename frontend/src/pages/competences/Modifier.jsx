import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import NavBar from '../../components/NavBar.jsx'
import Spinner from '../../components/Spinner.jsx'
import useCompetenceStore from '../../stores/useCompetenceStore.js'
import useCategorieStore from '../../stores/useCategorieStore.js'
import useToastStore from '../../stores/useToastStore.js'
import './Nouvelle.css'

/* Formulaire de modification d'une compétence — prérempli avec ses données actuelles */
function ModifierCompetence() {
  const { id }              = useParams()
  const navigate            = useNavigate()
  const competences         = useCompetenceStore((state) => state.competences)
  const modifierCompetence  = useCompetenceStore((state) => state.modifierCompetence)
  const categories          = useCategorieStore((state) => state.categories)
  const ajouterToast        = useToastStore((state) => state.ajouterToast)
  const competence          = competences.find((c) => c.id === Number(id))

  const [nom,         setNom]         = useState(competence?.nom         ?? '')
  const [categorie,   setCategorie]   = useState(competence?.categorie   ?? '')
  const [description, setDescription] = useState(competence?.description ?? '')
  const [erreurs,  setErreurs]  = useState({})
  const [enCours,  setEnCours]  = useState(false)

  if (!competence) {
    return (
      <div className="nouvelle-competence">
        <NavBar />
        <main className="nouvelle-competence__contenu">
          <p style={{ color: 'var(--couleur-texte-secondaire)' }}>Compétence introuvable.</p>
        </main>
      </div>
    )
  }

  const formulaireIncomplet = !nom.trim() || !categorie

  function valider() {
    const e = {}
    if (!nom.trim()) e.nom       = 'Le nom de la compétence est obligatoire'
    if (!categorie)  e.categorie = 'La catégorie est obligatoire'
    return e
  }

  function gererSoumission(e) {
    e.preventDefault()
    const erreursDetectees = valider()
    if (Object.keys(erreursDetectees).length > 0) {
      setErreurs(erreursDetectees)
      return
    }
    setEnCours(true)
    setTimeout(() => {
      modifierCompetence(Number(id), { nom, categorie, description })
      ajouterToast(`La compétence "${nom}" a été modifiée avec succès.`)
      navigate(`/competences/${id}`)
    }, 400)
  }

  return (
    <div className="nouvelle-competence">
      <NavBar />

      <main className="nouvelle-competence__contenu">
        <div className="nouvelle-competence__entete">
          <h1 className="nouvelle-competence__titre">Modifier une compétence</h1>
        </div>

        <form className="nouvelle-competence__formulaire" onSubmit={gererSoumission} noValidate>

          <div className="nouvelle-competence__champ">
            <label className="nouvelle-competence__label" htmlFor="nom">Nom de la compétence *</label>
            <input
              className={`nouvelle-competence__input${erreurs.nom ? ' nouvelle-competence__input--erreur' : ''}`}
              id="nom" type="text" value={nom}
              onChange={(e) => { setNom(e.target.value); setErreurs((err) => ({ ...err, nom: '' })) }}
            />
            {erreurs.nom && <p className="nouvelle-competence__erreur">{erreurs.nom}</p>}
          </div>

          <div className="nouvelle-competence__champ">
            <label className="nouvelle-competence__label" htmlFor="categorie">Catégorie *</label>
            <select
              className={`nouvelle-competence__select${erreurs.categorie ? ' nouvelle-competence__input--erreur' : ''}`}
              id="categorie" value={categorie}
              onChange={(e) => { setCategorie(e.target.value); setErreurs((err) => ({ ...err, categorie: '' })) }}
            >
              <option value="">— Choisir une catégorie —</option>
              {categories.map((c) => <option key={c.nom} value={c.nom}>{c.nom}</option>)}
            </select>
            {erreurs.categorie && <p className="nouvelle-competence__erreur">{erreurs.categorie}</p>}
          </div>

          <div className="nouvelle-competence__champ">
            <label className="nouvelle-competence__label" htmlFor="description">
              Description <span className="nouvelle-competence__optionnel">(optionnel)</span>
            </label>
            <textarea
              className="nouvelle-competence__textarea"
              id="description" rows={3} value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="nouvelle-competence__boutons">
            <button type="button" className="nouvelle-competence__btn-annuler" onClick={() => navigate(`/competences/${id}`)}>
              Annuler
            </button>
            <button type="submit" className="nouvelle-competence__btn-creer" disabled={formulaireIncomplet || enCours}>
              {enCours ? <><Spinner /> En cours…</> : 'Enregistrer les modifications'}
            </button>
          </div>

        </form>
      </main>
    </div>
  )
}

export default ModifierCompetence
