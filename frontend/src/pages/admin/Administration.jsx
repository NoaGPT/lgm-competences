import { useState } from 'react'
import NavBar from '../../components/NavBar.jsx'
import useCompetenceStore from '../../stores/useCompetenceStore.js'
import useCategorieStore from '../../stores/useCategorieStore.js'
import useToastStore from '../../stores/useToastStore.js'
import './Administration.css'

function Administration() {
  const competences                  = useCompetenceStore((state) => state.competences)
  const renommerCategorieCompetences = useCompetenceStore((state) => state.renommerCategorieCompetences)
  const categories                   = useCategorieStore((state) => state.categories)
  const ajouterCategorie             = useCategorieStore((state) => state.ajouterCategorie)
  const renommerCategorie            = useCategorieStore((state) => state.renommerCategorie)
  const supprimerCategorie           = useCategorieStore((state) => state.supprimerCategorie)
  const ajouterToast                 = useToastStore((state) => state.ajouterToast)

  const [nouvelleCategorie,    setNouvelleCategorie]    = useState('')
  const [erreurAjout,          setErreurAjout]          = useState('')
  const [editingNom,           setEditingNom]           = useState(null)
  const [nouveauNom,           setNouveauNom]           = useState('')
  const [erreurRenommage,      setErreurRenommage]      = useState('')
  const [confirmerSupprNom,    setConfirmerSupprNom]    = useState(null)

  function gererAjout(e) {
    e.preventDefault()
    const nom = nouvelleCategorie.trim()
    if (!nom) { setErreurAjout('Le nom de la catégorie est obligatoire.'); return }
    if (categories.some((c) => c.nom.toLowerCase() === nom.toLowerCase())) {
      setErreurAjout('Cette catégorie existe déjà.')
      return
    }
    ajouterCategorie(nom)
    ajouterToast(`La catégorie "${nom}" a été ajoutée avec succès.`)
    setNouvelleCategorie('')
    setErreurAjout('')
  }

  function demarrerRenommage(nom) {
    setEditingNom(nom)
    setNouveauNom(nom)
    setErreurRenommage('')
  }

  function validerRenommage(ancienNom) {
    const nom = nouveauNom.trim()
    if (!nom) { setErreurRenommage('Le nom est obligatoire.'); return }
    if (nom.toLowerCase() !== ancienNom.toLowerCase() &&
        categories.some((c) => c.nom.toLowerCase() === nom.toLowerCase())) {
      setErreurRenommage('Ce nom est déjà utilisé.')
      return
    }
    renommerCategorie(ancienNom, nom)
    renommerCategorieCompetences(ancienNom, nom)
    ajouterToast(`La catégorie "${ancienNom}" a été renommée en "${nom}".`)
    setEditingNom(null)
    setErreurRenommage('')
  }

  function validerSuppression(nom) {
    supprimerCategorie(nom)
    setConfirmerSupprNom(null)
    ajouterToast(`La catégorie "${nom}" a été supprimée.`)
  }

  return (
    <div className="admin">
      <NavBar />

      <main className="admin__contenu">

        <div className="admin__entete">
          <h1 className="admin__titre">Administration</h1>
          <p className="admin__sous-titre">Gestion des paramètres de l'application</p>
        </div>

        <section>
          <h2 className="admin__section-titre">Toutes les catégories</h2>
          <p className="admin__section-desc">
            {categories.length} catégorie{categories.length > 1 ? 's' : ''} — elles regroupent les compétences du catalogue.
          </p>

          <div className="admin__categories">
            {categories.map((cat) => {
              const nombre = competences.filter((c) => c.categorie === cat.nom).length
              const enEdition = editingNom === cat.nom

              return (
                <div key={cat.nom} className="admin__categorie-carte">
                  {enEdition ? (
                    <div className="admin__categorie-edit">
                      <input
                        className={`admin__input-edit${erreurRenommage ? ' admin__input-nouvelle--erreur' : ''}`}
                        type="text"
                        value={nouveauNom}
                        onChange={(e) => { setNouveauNom(e.target.value); setErreurRenommage('') }}
                        autoFocus
                      />
                      {erreurRenommage && <span className="admin__erreur-inline">{erreurRenommage}</span>}
                      <button className="admin__categorie-btn admin__categorie-btn--valider" onClick={() => validerRenommage(cat.nom)}>
                        Valider
                      </button>
                      <button className="admin__categorie-btn admin__categorie-btn--annuler" onClick={() => setEditingNom(null)}>
                        Annuler
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className={`admin__categorie-badge admin__categorie-badge--${cat.nom.toLowerCase()}`}>
                        {cat.nom}
                      </span>
                      <div className="admin__categorie-info">
                        <span className="admin__categorie-desc">{cat.description}</span>
                      </div>
                      <span className="admin__categorie-compte">
                        {nombre} compétence{nombre > 1 ? 's' : ''}
                      </span>
                      <div className="admin__categorie-actions">
                        <button
                          className="admin__categorie-btn admin__categorie-btn--renommer"
                          onClick={() => demarrerRenommage(cat.nom)}
                        >
                          Renommer
                        </button>
                        <button
                          className="admin__categorie-btn admin__categorie-btn--supprimer"
                          disabled={nombre > 0}
                          title={nombre > 0 ? `Impossible : ${nombre} compétence${nombre > 1 ? 's' : ''} utilisent cette catégorie` : ''}
                          onClick={() => setConfirmerSupprNom(cat.nom)}
                        >
                          Supprimer
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>

          <form className="admin__form-nouvelle" onSubmit={gererAjout} noValidate>
            <input
              className={`admin__input-nouvelle${erreurAjout ? ' admin__input-nouvelle--erreur' : ''}`}
              type="text"
              placeholder="Nom de la nouvelle catégorie"
              value={nouvelleCategorie}
              onChange={(e) => { setNouvelleCategorie(e.target.value); setErreurAjout('') }}
            />
            <button type="submit" className="admin__btn-nouvelle">
              + Nouvelle catégorie
            </button>
          </form>
          {erreurAjout && <p className="admin__erreur">{erreurAjout}</p>}
        </section>

      </main>

      {confirmerSupprNom && (
        <div className="admin__overlay" onClick={() => setConfirmerSupprNom(null)}>
          <div className="admin__modale" onClick={(e) => e.stopPropagation()}>
            <h2 className="admin__modale-titre">Confirmer la suppression</h2>
            <p className="admin__modale-texte">
              Êtes-vous sûr de vouloir supprimer la catégorie <strong>{confirmerSupprNom}</strong> ? Cette action est irréversible.
            </p>
            <div className="admin__modale-boutons">
              <button className="admin__modale-btn-annuler" onClick={() => setConfirmerSupprNom(null)}>
                Annuler
              </button>
              <button className="admin__modale-btn-supprimer" onClick={() => validerSuppression(confirmerSupprNom)}>
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default Administration
