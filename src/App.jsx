import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddStagiaire from './pages/AddStagiaire'
import StagiairesActifs from './pages/StagiairesActifs'
import StagiairesArchives from './pages/StagiairesArchives'

export default function App() {
  return (
    <Routes>
      {/* Login route - standalone, no layout */}
      <Route path='/login' element={<Login />} />
      
      {/* Protected routes with shared layout */}
      <Route 
        path='/' 
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        {/* Child routes - these will render in <Outlet /> */}
        <Route index element={<Dashboard />} />
        <Route path='add' element={<AddStagiaire />} />
        <Route path='actifs' element={<StagiairesActifs />} />
        <Route path='archives' element={<StagiairesArchives />} />
      </Route>
    </Routes>
  )
}