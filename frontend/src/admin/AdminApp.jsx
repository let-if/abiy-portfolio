import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../context/AuthContext.jsx';
import AdminLayout from './AdminLayout.jsx';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';
import ProfileEditor from './ProfileEditor.jsx';
import SectionsManager from './SectionsManager.jsx';
import ResourceManager from './ResourceManager.jsx';
import MessagesPage from './MessagesPage.jsx';
import MediaPage from './MediaPage.jsx';
import SettingsPage from './SettingsPage.jsx';

function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-10 text-center text-slate-500">Loading…</p>;
  return user ? children : <Navigate to="/admin/login" replace />;
}

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<RequireAuth><AdminLayout /></RequireAuth>}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<ProfileEditor />} />
          <Route path="sections" element={<SectionsManager />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="media" element={<MediaPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path=":resource" element={<ResourceManager />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
