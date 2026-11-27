import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Welcome from './pages/Welcome.jsx';
import Tasks from './pages/Tasks.jsx';

// Token bo'lsa sahifani ko'rsatadi, bo'lmasa Login'ga yuboradi
function PrivateRoute({ children }) {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
}

// Token bor bo'lsa, Login/Register ochilmaydi, vazifalarga yuboradi
function GuestRoute({ children }) {
  return localStorage.getItem('token') ? <Navigate to="/tasks" replace /> : children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/welcome" element={<PrivateRoute><Welcome /></PrivateRoute>} />
      <Route path="/tasks" element={<PrivateRoute><Tasks /></PrivateRoute>} />
      <Route path="/" element={<Navigate to="/tasks" replace />} />
      <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
      <Route path="*" element={<Navigate to="/tasks" replace />} />
    </Routes>
  );
}
