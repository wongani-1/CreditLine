import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout'
import PageWrapper from './components/PageWrapper'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'
import { outlets } from './data/mockData'
import CustomersPage from './pages/CustomersPage'
import DashboardPage from './pages/DashboardPage'
import DevicesPage from './pages/DevicesPage'
import LoginPage from './pages/LoginPage'
import NotificationsPage from './pages/NotificationsPage'
import RegisterPage from './pages/RegisterPage'
import SettingsPage from './pages/SettingsPage'
import TransactionsPage from './pages/TransactionsPage'

function App() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const defaultOutlet = useMemo(() => outlets[0], [])
  const [selectedOutlet, setSelectedOutlet] = useState(defaultOutlet)

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />}
        />

        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <PageWrapper>
                <LoginPage />
              </PageWrapper>
            )
          }
        />
        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <PageWrapper>
                <RegisterPage />
              </PageWrapper>
            )
          }
        />

        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout
                outlet={selectedOutlet}
                setOutlet={setSelectedOutlet}
                outletOptions={outlets}
              />
            </ProtectedRoute>
          }
        >
          <Route
            path="/dashboard"
            element={
              <PageWrapper>
                <DashboardPage />
              </PageWrapper>
            }
          />
          <Route
            path="/transactions"
            element={
              <PageWrapper>
                <TransactionsPage />
              </PageWrapper>
            }
          />
          <Route
            path="/devices"
            element={
              <PageWrapper>
                <DevicesPage />
              </PageWrapper>
            }
          />
          <Route
            path="/customers"
            element={
              <PageWrapper>
                <CustomersPage />
              </PageWrapper>
            }
          />
          <Route
            path="/notifications"
            element={
              <PageWrapper>
                <NotificationsPage />
              </PageWrapper>
            }
          />
          <Route
            path="/settings"
            element={
              <PageWrapper>
                <SettingsPage />
              </PageWrapper>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default App
