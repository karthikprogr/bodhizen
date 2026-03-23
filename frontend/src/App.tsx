import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import ChatPage from './pages/ChatPage';
import QuizPage from './pages/QuizPage';
import CodeEditorPage from './pages/CodeEditorPage';
import ProfilePage from './pages/ProfilePage';
import ShellLayout from './components/layout/ShellLayout';

/** Redirect to /login when no JWT token is present in localStorage. */
function RequireAuth({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Protected routes – wrapped in ShellLayout */}
      <Route
        path="/*"
        element={
          <RequireAuth>
            <ShellLayout>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/quiz" element={<QuizPage />} />
                <Route path="/code" element={<CodeEditorPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </ShellLayout>
          </RequireAuth>
        }
      />
    </Routes>
  );
}

export default App;
