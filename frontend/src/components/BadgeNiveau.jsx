import './BadgeNiveau.css'

const CONFIG = {
  1: { label: 'Débutant',      couleur: 'rouge',      etoiles: 1 },
  2: { label: 'Débutant',      couleur: 'rouge',      etoiles: 2 },
  3: { label: 'Intermédiaire', couleur: 'orange',     etoiles: 3 },
  4: { label: 'Avancé',        couleur: 'vert',       etoiles: 4 },
  5: { label: 'Expert',        couleur: 'vert-fonce', etoiles: 5 },
}

/* Affiche le niveau de maîtrise d'une compétence avec étoiles et badge */
function BadgeNiveau({ niveau }) {
  const config = CONFIG[niveau] ?? CONFIG[1]
  const etoiles = Array.from({ length: 5 }, (_, i) => i < config.etoiles ? '⭐' : '☆')

  return (
    <span className={`badge-niveau badge-niveau--${config.couleur}`}>
      <span className="badge-niveau__etoiles">{etoiles.join('')}</span>
      <span className="badge-niveau__label">{config.label}</span>
    </span>
  )
}

export default BadgeNiveau
