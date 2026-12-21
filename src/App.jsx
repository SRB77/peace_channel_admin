import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminLayout from './components/layout/AdminLayout';
import Login from './pages/Login';
import Home from './pages/Home';
import Users from './pages/Users';
import Circulars from './pages/Circulars';
import Events from './pages/Events';
import SuccessStories from './pages/SuccessStories';
import Researches from './pages/Researches';
import Internships from './pages/Internships';
import Helpdesk from './pages/Helpdesk';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/home" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/circulars" element={<Circulars />} />
        <Route path="/events" element={<Events />} />
        <Route path="/success-stories" element={<SuccessStories />} />
        <Route path="/researches" element={<Researches />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/helpdesk" element={<Helpdesk />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
