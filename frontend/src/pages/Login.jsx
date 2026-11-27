import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getError } from '../api.js';
import AuthLayout from './AuthLayout.jsx';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.user.name);
      navigate('/tasks');
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Bugungi ishlaringiz shu yerda"
      text="Kiring va qolgan vazifalaringizni davom ettiring."
    >
      <form onSubmit={handleSubmit}>
        <h1>Hisobingizga kiring</h1>
        <p className="muted">Email va parolingizni kiriting.</p>

        {error && <p className="error" role="alert">{error}</p>}

        <label className="field">
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="off"
            required
          />
        </label>
        <label className="field">
          Parol
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
        </label>

        <button className="btn block" disabled={loading}>
          {loading ? 'Kirilmoqda...' : 'Kirish'}
        </button>
        <p className="switch">
          Hisobingiz yo'qmi? <Link to="/register">Ro'yxatdan o'tish</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
