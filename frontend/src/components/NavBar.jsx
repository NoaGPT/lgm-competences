import { NavLink, useNavigate } from 'react-router-dom'
import './NavBar.css'

/* Barre de navigation — présente sur toutes les pages sauf /login */
function NavBar() {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      {/* Logo LGM à gauche */}
      <div className="navbar__logo-cadre" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
        <span className="navbar__logo">lgm<span className="navbar__logo-slash">/</span></span>
      </div>

      {/* Liens et bouton à droite */}
      <div className="navbar__droite">
        <ul className="navbar__liens">
          <li>
            <NavLink
              to="/employes"
              className={({ isActive }) => 'navbar__lien' + (isActive ? ' navbar__lien--actif' : '')}
            >
              Employés
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/competences"
              className={({ isActive }) => 'navbar__lien' + (isActive ? ' navbar__lien--actif' : '')}
            >
              Compétences
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin"
              className={({ isActive }) => 'navbar__lien' + (isActive ? ' navbar__lien--actif' : '')}
            >
              Administration
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/aide"
              className={({ isActive }) => 'navbar__lien' + (isActive ? ' navbar__lien--actif' : '')}
            >
              Aide
            </NavLink>
          </li>
        </ul>

        <button className="navbar__btn-deconnexion" onClick={() => navigate('/login')}>
          Se déconnecter
        </button>
      </div>
    </nav>
  )
}

export default NavBar
