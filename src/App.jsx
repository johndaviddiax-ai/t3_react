import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'
import '@fontsource/roboto/latin-700.css'
import { theme } from './shared/theme.jsx'
import { AuthProvider } from './shared/auth/AuthProvider.jsx'
import ProtectedRoute from './shared/auth/ProtectedRoute.jsx'
import Landing from './pages/Landing.jsx'

// Pantalla de carga mientras se descarga una página (evita saltos y pantalla en blanco).
const Loading = () => (
  <Box role="status" aria-label="Cargando" sx={{ minHeight: '100svh', display: 'grid', placeItems: 'center' }}>
    <CircularProgress />
  </Box>
)

// Las demás pantallas se cargan solo cuando se visitan (mejor rendimiento).
const Login = lazy(() => import('./pages/Login.jsx'))
const Register = lazy(() => import('./pages/Register.jsx'))
const Recover = lazy(() => import('./pages/Recover.jsx'))
const DashboardCliente = lazy(() => import('./pages/dashboard/DashboardCliente.jsx'))
const DashboardAdmin = lazy(() => import('./pages/dashboard/DashboardAdmin.jsx'))

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/recover" element={<Recover />} />
              <Route path="/dashboard" element={<Navigate to="/dashboard/cliente" replace />} />
              <Route
                path="/dashboard/cliente"
                element={
                  <ProtectedRoute role="cliente">
                    <DashboardCliente />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/admin"
                element={
                  <ProtectedRoute role="admin">
                    <DashboardAdmin />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
