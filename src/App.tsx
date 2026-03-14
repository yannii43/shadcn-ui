import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Layout } from '@/components/Layout';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/admin/Dashboard';
import AdminCreateSession from './pages/admin/CreateSession';
import AdminSessionDetail from './pages/admin/SessionDetail';
import AdminAnalytics from './pages/admin/Analytics';
import ProfDashboard from './pages/prof/Dashboard';
import ProfSession from './pages/prof/Session';
import StudentHome from './pages/student/Home';
import StudentScan from './pages/student/Scan';
import StudentFace from './pages/student/Face';
import StudentExit from './pages/student/Exit';
import StudentEndSession from './pages/student/EndSession';
import StudentHistory from './pages/student/History';
import StudentProfile from './pages/student/Profile';
import TabletDisplay from './pages/tablet/Display';
import DevScreens from './pages/dev/Screens';
import TestAccounts from './pages/dev/TestAccounts';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected routes - Admin */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout title="Tableau de bord Responsable">
                  <AdminDashboard />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/admin/sessions/new" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout title="Créer une séance">
                  <AdminCreateSession />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/admin/sessions/:id" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout title="Détail séance">
                  <AdminSessionDetail />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/admin/analytics" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout title="Analytics & Rapports">
                  <AdminAnalytics />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Protected routes - Prof */}
            <Route path="/prof" element={
              <ProtectedRoute allowedRoles={['prof']}>
                <Layout title="Tableau de bord Professeur">
                  <ProfDashboard />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/prof/session" element={
              <ProtectedRoute allowedRoles={['prof']}>
                <Layout title="Gestion de séance">
                  <ProfSession />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Protected routes - Student */}
            <Route path="/student" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout title="Accueil Étudiant">
                  <StudentHome />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/student/scan" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout title="Scanner QR Code">
                  <StudentScan />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/student/face" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout title="Vérification faciale">
                  <StudentFace />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/student/exit" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout title="Sortie de cours">
                  <StudentExit />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/student/end-session" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout title="Fin de cours">
                  <StudentEndSession />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/student/history" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout title="Historique des présences">
                  <StudentHistory />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/student/profile" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Layout title="Mon profil">
                  <StudentProfile />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Tablet display (public) */}
            <Route path="/tablet" element={<TabletDisplay />} />

            {/* Dev tools */}
            <Route path="/dev/screens" element={<DevScreens />} />
            <Route path="/dev/accounts" element={<TestAccounts />} />

            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/dev/accounts" replace />} />
            
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;