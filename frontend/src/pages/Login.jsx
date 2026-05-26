import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

/* Page de connexion — formulaire email + mot de passe */
function Login() {
  const navigate = useNavigate()
  const [email, setEmail]           = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreurEmail, setErreurEmail]           = useState('')
  const [erreurMotDePasse, setErreurMotDePasse] = useState('')

  function gererConnexion(e) {
    e.preventDefault()

    let valide = true

    if (!email.trim()) {
      setErreurEmail('Veuillez entrer votre adresse email')
      valide = false
    } else {
      setErreurEmail('')
    }

    if (!motDePasse.trim()) {
      setErreurMotDePasse('Veuillez entrer votre mot de passe')
      valide = false
    } else {
      setErreurMotDePasse('')
    }

    if (valide) navigate('/dashboard')
  }

  return (
    <div className="login">
      <div className="login__grille" aria-hidden="true" />

      <main className="login__contenu">
        <div className="login__logo-cadre" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span className="login__logo-texte">lgm<span className="login__logo-slash">/</span></span>
        </div>

        <h1 className="login__titre">Connexion</h1>
        <p className="login__sous-titre">Plateforme interne LGM</p>

        <form className="login__formulaire" onSubmit={gererConnexion} noValidate>
          <div className="login__champ">
            <label className="login__label" htmlFor="email">Adresse email *</label>
            <input
              className={`login__input${erreurEmail ? ' login__input--erreur' : ''}`}
              id="email"
              type="email"
              placeholder="prenom.nom@lgm.fr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {erreurEmail && <p className="login__erreur">{erreurEmail}</p>}
          </div>

          <div className="login__champ">
            <label className="login__label" htmlFor="motdepasse">Mot de passe *</label>
            <input
              className={`login__input${erreurMotDePasse ? ' login__input--erreur' : ''}`}
              id="motdepasse"
              type="password"
              placeholder="••••••••"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
            />
            {erreurMotDePasse && <p className="login__erreur">{erreurMotDePasse}</p>}
          </div>

          <button className="login__bouton" type="submit" disabled={!email.trim() || !motDePasse.trim()}>
            Se connecter
          </button>
        </form>

        <p className="login__bienvenue">Bienvenue sur la gestion des compétences LGM</p>
      </main>
    </div>
  )
}

export default Login
