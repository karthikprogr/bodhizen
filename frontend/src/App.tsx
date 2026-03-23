import { Route, Routes, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import ChatPage from './pages/ChatPage';
import QuizPage from './pages/QuizPage';
import CodeEditorPage from './pages/CodeEditorPage';
import ProfilePage from './pages/ProfilePage';
import ShellLayout from './components/layout/ShellLayout';

function App() {
  return (
    <ShellLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/code" element={<CodeEditorPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        {/* Login/Signup are still reachable directly if you ever re-enable auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </ShellLayout>
  );
}

export default App;
