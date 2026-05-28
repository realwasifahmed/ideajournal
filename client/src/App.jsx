import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import useAuthStore from './store/authStore'
import AuthLayout from './layouts/AuthLayout'
import AppLayout from './layouts/AppLayout'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import DashboardPage from './pages/DashboardPage'
import NewIdeaPage from './pages/NewIdeaPage'
import IdeaDetailPage from './pages/IdeaDetailPage'
import PostUpdatePage from './pages/PostUpdatePage'
import EditUpdatePage from './pages/EditUpdatePage'
import EditIdeaPage from './pages/EditIdeaPage'
import AccountPage from './pages/AccountPage'

function AuthInit() {
  const fetchMe = useAuthStore((state) => state.fetchMe)

  useEffect(() => {
    fetchMe()
  }, [fetchMe])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthInit />
      <Routes>
        {/* Public auth routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>

        {/* Protected app routes */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<DashboardPage />} />
          <Route path="/ideas/new" element={<NewIdeaPage />} />
          <Route path="/ideas/:slug" element={<IdeaDetailPage />} />
          <Route path="/ideas/:slug/updates/new" element={<PostUpdatePage />} />
          <Route path="/ideas/:slug/updates/:updateId/edit" element={<EditUpdatePage />} />
          <Route path="/ideas/:slug/edit" element={<EditIdeaPage />} />
          <Route path="/account" element={<AccountPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
