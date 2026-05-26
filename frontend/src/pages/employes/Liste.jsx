import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from '../../components/NavBar.jsx'
import Spinner from '../../components/Spinner.jsx'
import useEmployeStore from '../../stores/useEmployeStore.js'
import useCompetenceStore from '../../stores/useCompetenceStore.js'
import useNiveauStore from '../../stores/useNiveauStore.js'
import useToastStore from '../../stores/useToastStore.js'
import './Liste.css'

/* Page liste des employés avec tableau, ajout et suppression */
function ListeEmployes() {
  const navigate  = useNavigate()

  const employes          = useEmployeStore((state) => state.employes)
  const supprimerEmploye  = useEmployeStore((state) => state.supprimerEmploye)
  const competences       = useCompetenceStore((state) => state.competences)
  const niveaux                    = useNiveauStore((state) => state.niveaux)
  const supprimerNiveauxParEmploye = useNiveauStore((state) => state.supprimerNiveauxParEmploye)
  const ajouterToast               = useToastStore((state) => state.ajouterToast)

  const [recherche,              setRecherche]              = useState('')
  const [filtreDepartement,      setFiltreDepartement]      = useState('')
  const [filtreCompetence,       setFiltreCompetence]       = useState('')
  const [confirmerSuppressionId, setConfirmerSuppressionId] = useState(null)
  const [enCoursSuppression,     setEnCoursSuppression]     = useState(false)

  const employesFiltres = employes.filter((e) => {
    const texte = recherche.toLowerCase()
    const correspondRecherche    = e.prenom.toLowerCase().includes(texte) || e.nom.toLowerCase().includes(texte)
    const correspondDepartement  = !filtreDepartement || e.departement === filtreDepartement
    const correspondCompetence   = !filtreCompetence  || niveaux.some((n) => n.employeId === e.id && n.competenceId === Number(filtreCompetence))
    return correspondRecherche && correspondDepartement && correspondCompetence
  })

  const employeASupprimer = employes.find((e) => e.id === confirmerSuppressionId)

  const LABELS_NIVEAU = { 1: 'Notions', 2: 'Débutant', 3: 'Intermédiaire', 4: 'Avancé', 5: 'Expert' }

  function exporterCSV() {
    const entete = ['Prénom', 'Nom', 'Email', 'Département', 'Compétences'].join(';')
    const lignes = employes.map((e) => {
      const competencesEmploye = niveaux
        .filter((n) => n.employeId === e.id)
        .map((n) => {
          const comp = competences.find((c) => c.id === n.competenceId)
          return comp ? `${comp.nom} (Niveau ${n.niveau} - ${LABELS_NIVEAU[n.niveau]})` : null
        })
        .filter(Boolean)
        .join(' | ')
      return [`"${e.prenom}"`, `"${e.nom}"`, `"${e.email}"`, `"${e.departement}"`, `"${competencesEmploye}"`].join(';')
    })
    const csv = '﻿' + [entete, ...lignes].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `LGM-employes_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  function validerSuppression() {
    const nomComplet = `${employeASupprimer.prenom} ${employeASupprimer.nom}`
    setEnCoursSuppression(true)
    setTimeout(() => {
      supprimerNiveauxParEmploye(confirmerSuppressionId)
      supprimerEmploye(confirmerSuppressionId)
      setConfirmerSuppressionId(null)
      setEnCoursSuppression(false)
      ajouterToast(`L'employé ${nomComplet} a été supprimé avec succès.`)
    }, 400)
  }

  return (
    <div className="liste-employes">
      <NavBar />

      <main className="liste-employes__contenu">

        {/* En-tête avec titre et bouton */}
        <div className="liste-employes__entete">
          <div>
            <h1 className="liste-employes__titre">Employés</h1>
            <p className="liste-employes__sous-titre">{employes.length} collaborateur{employes.length > 1 ? 's' : ''}</p>
          </div>
          <div className="liste-employes__entete-boutons">
            <button className="liste-employes__btn-exporter" onClick={exporterCSV}>
              📑 Exporter en CSV
            </button>
            <button className="liste-employes__btn-ajouter" onClick={() => navigate('/employes/nouveau')}>
              + Ajouter un employé
            </button>
          </div>
        </div>

        {/* Filtres */}
        <div className="liste-employes__filtres">
          <input
            className="liste-employes__recherche"
            type="text"
            placeholder="Rechercher par prénom ou nom..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
          <select
            className="liste-employes__filtre-dept"
            value={filtreDepartement}
            onChange={(e) => setFiltreDepartement(e.target.value)}
          >
            <option value="">Tous les départements</option>
            <option value="Marketing">Marketing</option>
            <option value="RH">RH</option>
            <option value="Finance">Finance</option>
            <option value="Technique">Technique</option>
            <option value="Direction">Direction</option>
          </select>

          <select
            className="liste-employes__filtre-dept"
            value={filtreCompetence}
            onChange={(e) => setFiltreCompetence(e.target.value)}
          >
            <option value="">Toutes les compétences</option>
            {competences.map((c) => (
              <option key={c.id} value={c.id}>{c.nom}</option>
            ))}
          </select>

          {(filtreDepartement || filtreCompetence) && (
            <button
              className="liste-employes__btn-reinitialiser"
              onClick={() => { setFiltreDepartement(''); setFiltreCompetence('') }}
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>

        {/* Tableau */}
        <table className="liste-employes__tableau">
          <thead>
            <tr>
              <th>Prénom Nom</th>
              <th>Email</th>
              <th>Département</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employesFiltres.length === 0 && (
              <tr>
                <td colSpan="4" className="liste-employes__vide">
                  Aucun résultat.
                </td>
              </tr>
            )}
            {employesFiltres.map((employe) => (
              <tr key={employe.id}>
                <td className="liste-employes__nom">{employe.prenom} {employe.nom}</td>
                <td className="liste-employes__email">{employe.email}</td>
                <td>
                  <span className={`liste-employes__badge liste-employes__badge--${employe.departement.toLowerCase()}`}>
                    {employe.departement}
                  </span>
                </td>
                <td className="liste-employes__actions">
                  <button
                    className="liste-employes__btn-voir"
                    onClick={() => navigate(`/employes/${employe.id}`)}
                  >
                    Voir
                  </button>
                  <button
                    className="liste-employes__btn-supprimer"
                    onClick={() => setConfirmerSuppressionId(employe.id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </main>

      {/* Fenêtre de confirmation de suppression */}
      {confirmerSuppressionId && (
        <div className="liste-employes__overlay" onClick={() => setConfirmerSuppressionId(null)}>
          <div className="liste-employes__modale" onClick={(e) => e.stopPropagation()}>
            <h2 className="liste-employes__modale-titre">Confirmer la suppression</h2>
            <p className="liste-employes__modale-texte">
              Êtes-vous sûr de vouloir supprimer{' '}
              <strong>{employeASupprimer?.prenom} {employeASupprimer?.nom}</strong> ?{' '}
              Cette action est irréversible.
            </p>
            <div className="liste-employes__modale-boutons">
              <button className="liste-employes__btn-annuler" onClick={() => setConfirmerSuppressionId(null)}>
                Annuler
              </button>
              <button className="liste-employes__btn-supprimer-confirmer" onClick={validerSuppression} disabled={enCoursSuppression}>
                {enCoursSuppression ? <><Spinner /> En cours…</> : 'Supprimer définitivement'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default ListeEmployes
