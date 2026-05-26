import { Routes, Route, Navigate } from 'react-router-dom'
import Toast from './components/Toast.jsx'
import Accueil from './pages/Accueil.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ListeEmployes from './pages/employes/Liste.jsx'
import ListeCompetences from './pages/competences/Liste.jsx'
import FicheCompetence from './pages/competences/Fiche.jsx'
import NouvelleCompetence from './pages/competences/Nouvelle.jsx'
import ModifierCompetence from './pages/competences/Modifier.jsx'
import NouvelEmploye from './pages/employes/Nouveau.jsx'
import FicheEmploye from './pages/employes/Fiche.jsx'
import ModifierEmploye from './pages/employes/Modifier.jsx'
import Verification from './pages/Verification.jsx'
import Administration from './pages/admin/Administration.jsx'
import Aide from './pages/Aide.jsx'

function App() {
  return (
    <>
    <Toast />
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/employes" element={<ListeEmployes />} />
      <Route path="/employes/nouveau" element={<NouvelEmploye />} />
      <Route path="/employes/:id" element={<FicheEmploye />} />
      <Route path="/employes/:id/modifier" element={<ModifierEmploye />} />
      <Route path="/competences" element={<ListeCompetences />} />
      <Route path="/competences/nouvelle" element={<NouvelleCompetence />} />
      <Route path="/competences/:id" element={<FicheCompetence />} />
      <Route path="/competences/:id/modifier" element={<ModifierCompetence />} />
      <Route path="/admin" element={<Administration />} />
      <Route path="/aide" element={<Aide />} />
      <Route path="/verification" element={<Verification />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  )
}

export default App
