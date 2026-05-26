import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from '../../components/NavBar.jsx'
import Spinner from '../../components/Spinner.jsx'
import useEmployeStore from '../../stores/useEmployeStore.js'
import useToastStore from '../../stores/useToastStore.js'
import './Nouveau.css'

const DEPARTEMENTS = ['Marketing', 'RH', 'Finance', 'Technique', 'Direction']

/* Formulaire de création d'un employé */
function NouvelEmploye() {
  const navigate        = useNavigate()
  const ajouterEmploye  = useEmployeStore((state) => state.ajouterEmploye)
  const ajouterToast    = useToastStore((state) => state.ajouterToast)

  const [prenom,      setPrenom]      = useState('')
  const [nom,         setNom]         = useState('')
  const [email,       setEmail]       = useState('')
  const [departement, setDepartement] = useState('')
  const [dateArrivee, setDateArrivee] = useState('')
  const [erreurs,  setErreurs]  = useState({})
  const [enCours,  setEnCours]  = useState(false)

  function valider() {
    const e = {}
    if (!prenom.trim())      e.prenom = 'Le prénom est obligatoire'
    if (!nom.trim())         e.nom    = 'Le nom est obligatoire'
    if (!email.trim())       e.email  = "L'adresse email est obligatoire"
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
      ajouterEmploye({ prenom, nom, email, departement, dateArrivee })
      ajouterToast(`L'employé ${prenom} ${nom} a été créé avec succès.`)
      navigate('/employes')
    }, 400)
  }

  return (
    <div className="nouveau-employe">
      <NavBar />

      <main className="nouveau-employe__contenu">
        <div className="nouveau-employe__entete">
          <h1 className="nouveau-employe__titre">Créer un employé</h1>
        </div>

        <form className="nouveau-employe__formulaire" onSubmit={gererSoumission} noValidate>

          {/* Prénom */}
          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="prenom">Prénom *</label>
            <input
              className={`nouveau-employe__input${erreurs.prenom ? ' nouveau-employe__input--erreur' : ''}`}
              id="prenom"
              type="text"
              placeholder="Marie"
              value={prenom}
              onChange={(e) => { setPrenom(e.target.value); setErreurs((err) => ({ ...err, prenom: '' })) }}
            />
            {erreurs.prenom && <p className="nouveau-employe__erreur">{erreurs.prenom}</p>}
          </div>

          {/* Nom */}
          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="nom">Nom *</label>
            <input
              className={`nouveau-employe__input${erreurs.nom ? ' nouveau-employe__input--erreur' : ''}`}
              id="nom"
              type="text"
              placeholder="Dubois"
              value={nom}
              onChange={(e) => { setNom(e.target.value); setErreurs((err) => ({ ...err, nom: '' })) }}
            />
            {erreurs.nom && <p className="nouveau-employe__erreur">{erreurs.nom}</p>}
          </div>

          {/* Email */}
          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="email">Adresse email *</label>
            <input
              className={`nouveau-employe__input${erreurs.email ? ' nouveau-employe__input--erreur' : ''}`}
              id="email"
              type="email"
              placeholder="marie.dubois@lgm.fr"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErreurs((err) => ({ ...err, email: '' })) }}
            />
            {erreurs.email && <p className="nouveau-employe__erreur">{erreurs.email}</p>}
          </div>

          {/* Département */}
          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="departement">Département</label>
            <select
              className="nouveau-employe__select"
              id="departement"
              value={departement}
              onChange={(e) => setDepartement(e.target.value)}
            >
              <option value="">— Choisir un département —</option>
              {DEPARTEMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Date d'arrivée */}
          <div className="nouveau-employe__champ">
            <label className="nouveau-employe__label" htmlFor="dateArrivee">Date d'arrivée</label>
            <input
              className="nouveau-employe__input"
              id="dateArrivee"
              type="date"
              value={dateArrivee}
              onChange={(e) => setDateArrivee(e.target.value)}
            />
          </div>

          {/* Boutons */}
          <div className="nouveau-employe__boutons">
            <button
              type="button"
              className="nouveau-employe__btn-annuler"
              onClick={() => navigate('/employes')}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="nouveau-employe__btn-creer"
              disabled={formulaireIncomplet || enCours}
            >
              {enCours ? <><Spinner /> En cours…</> : 'Créer'}
            </button>
          </div>

        </form>
      </main>
    </div>
  )
}

export default NouvelEmploye
