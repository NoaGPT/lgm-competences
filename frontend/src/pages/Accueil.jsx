import { useNavigate } from 'react-router-dom'
import './Accueil.css'

/* Page d'accueil publique — titre et bouton de connexion */
function Accueil() {
  const navigate = useNavigate()

  return (
    <div className="accueil">
      {/* Grille de points décorative en arrière-plan */}
      <div className="accueil__grille" aria-hidden="true" />

      {/* Logo LGM en haut à gauche — non cliquable */}
      <div className="accueil__logo-haut-gauche">
        <div className="accueil__logo-cadre">
          <span className="accueil__logo-texte">lgm<span className="accueil__logo-slash">/</span></span>
        </div>
      </div>

      {/* Conteneur principal centré */}
      <main className="accueil__contenu">

        {/* Ligne décorative */}
        <div className="accueil__separateur" />

        {/* Titres */}
        <h1 className="accueil__titre">Gestion des Compétences</h1>
        <p className="accueil__sous-titre">Plateforme interne LGM</p>

        {/* Bouton de connexion */}
        <button
          className="accueil__bouton-connexion"
          onClick={() => navigate('/login')}
        >
          Se connecter
        </button>

        {/* Mention bas de page */}
        <p className="accueil__mention">Accès réservé aux collaborateurs LGM</p>
      </main>

      {/* Copyright bas à droite */}
      <footer className="accueil__copyright">
        © 2026 LGM — Tous droits réservés
      </footer>
    </div>
  )
}

export default Accueil
