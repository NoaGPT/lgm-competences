import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import NavBar from '../../components/NavBar.jsx'
import Spinner from '../../components/Spinner.jsx'
import useEmployeStore from '../../stores/useEmployeStore.js'
import useToastStore from '../../stores/useToastStore.js'
import './Nouveau.css'

const DEPARTEMENTS = ['Marketing', 'RH', 'Finance', 'Technique', 'Direction']

/* Formulaire de modification d'un employé — prérempli avec ses données actuelles */
function ModifierEmploye() {
  const { id }          = useParams()
  const navigate        = useNavigate()
  const employes        = useEmployeStore((state) => state.employes)
  const modifierEmploye = useEmployeStore((state) => state.modifierEmploye)
  const ajouterToast    = useToastStore((state) => state.ajouterToast)
  const employe         = employes.find((e) => e.id === Number(id))

  const [prenom,      setPrenom]      = useState(employe?.prenom      ?? '')
  const [nom,         setNom]         = useState(employe?.nom         ?? '')
  const [email,       setEmail]       = useState(employe?.email       ?? '')
  const [departement, setDepartement] = useState(employe?.departement ?? '')
  const [dateArrivee, setDateArrivee] = useState(employe?.dateArrivee ?? '')
  const [erreurs,  setErreurs]  = useState({})
  const [enCours,  setEnCours]  = useState(false)

  if (!employe) {
    return (
      <div className="nouveau-employe">
        <NavBar />
        <main className="nouveau-employe__contenu">
          <p style={{ color: 'var(--couleur-texte-secondaire)' }}>Employé introuvable.</p>
        </main>
      </div>
    )
  }

  function valider() {
    const e = {}
    if (!prenom.trim())    e.prenom = 'Le prénom est obligatoire'
    if (!nom.trim())       e.nom    = 'Le nom est obligatoire'
    if (!email.trim())     e.email  = "L'adresse email est obligatoire"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                           e.email  = "L'adresse email n'est pas valide"
    return e
  }

  const formulaireIncomplet = !prenom.trim() || !nom.trim() || !email.trim()

  function gererSoumission(e) {
    e.preventDefault()
    const erreursDetectees = valider()
    if (Object.keys(erreursDetectees).length > 0) {
      setErreurs(erreursDetectees)
      return
    }
    setEnCours(true)
    setTimeout(() => {
      modifierEmploye(Number(id), { prenom, nom, email, departement, dateArrivee })
      ajouterToast(`Les informations de ${prenom} ${nom} ont été mises à jour.`)
      navigate('/employes')
    }, 400)
  }

  return (
    <div className="nouveau-employe">
      <NavBar />

      <main className="nouveau-employe__contenu">
        <div className="nouveau-employe__entete">
          <h1 className="nouveau-employe__titre">Modifier un employé</h1>
        </div>

        <form className="nouveau-employe__formulaire" onSubmit={gererSoumission} noValidate>

          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="prenom">Prénom *</label>
            <input
              className={`nouveau-employe__input${erreurs.prenom ? ' nouveau-employe__input--erreur' : ''}`}
              id="prenom" type="text" value={prenom}
              onChange={(e) => { setPrenom(e.target.value); setErreurs((err) => ({ ...err, prenom: '' })) }}
            />
            {erreurs.prenom && <p className="nouveau-employe__erreur">{erreurs.prenom}</p>}
          </div>

          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="nom">Nom *</label>
            <input
              className={`nouveau-employe__input${erreurs.nom ? ' nouveau-employe__input--erreur' : ''}`}
              id="nom" type="text" value={nom}
              onChange={(e) => { setNom(e.target.value); setErreurs((err) => ({ ...err, nom: '' })) }}
            />
            {erreurs.nom && <p className="nouveau-employe__erreur">{erreurs.nom}</p>}
          </div>

          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="email">Adresse email *</label>
            <input
              className={`nouveau-employe__input${erreurs.email ? ' nouveau-employe__input--erreur' : ''}`}
              id="email" type="email" value={email}
              onChange={(e) => { setEmail(e.target.value); setErreurs((err) => ({ ...err, email: '' })) }}
            />
            {erreurs.email && <p className="nouveau-employe__erreur">{erreurs.email}</p>}
          </div>

          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="departement">Département</label>
            <select
              className="nouveau-employe__select"
              id="departement" value={departement}
              onChange={(e) => setDepartement(e.target.value)}
            >
              <option value="">— Choisir un département —</option>
              {DEPARTEMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="dateArrivee">Date d'arrivée</label>
            <input
              className="nouveau-employe__input"
              id="dateArrivee" type="date" value={dateArrivee}
              onChange={(e) => setDateArrivee(e.target.value)}
            />
          </div>

          <div className="nouveau-employe__boutons">
            <button type="button" className="nouveau-employe__btn-annuler" onClick={() => navigate(`/employes/${id}`)}>
              Annuler
            </button>
            <button type="submit" className="nouveau-employe__btn-creer" disabled={formulaireIncomplet || enCours}>
              {enCours ? <><Spinner /> En cours…</> : 'Enregistrer'}
            </button>
          </div>

        </form>
      </main>
    </div>
  )
}

export default ModifierEmploye
