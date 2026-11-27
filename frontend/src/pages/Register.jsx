import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getError } from '../api.js';
import AuthLayout from './AuthLayout.jsx';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.user.name);
      navigate('/welcome');   // faqat server tasdiqlasa shu qatorga yetadi
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Rejangizni bir joyga yig'ing"
      text="Hisob yarating. Vazifalaringiz faqat sizga ko'rinadi."
    >
      <form onSubmit={handleSubmit}>
        <h1>Hisob yaratish</h1>
        <p className="muted">Bir daqiqada tayyor bo'ladi.</p>

        {error && <p className="error" role="alert">{error}</p>}

        <label className="field">
          Ism
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            autoComplete="off"
            required
            minLength={2}
          />
        </label>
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
          Parol (kamida 6 belgi)
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
            minLength={6}
          />
        </label>

        <button className="btn block" disabled={loading}>
          {loading ? 'Yaratilmoqda...' : "Ro'yxatdan o'tish"}
        </button>
        <p className="switch">
          Hisobingiz bormi? <Link to="/login">Kirish</Link>
        </p>
      </form>
    </AuthLayout>
  );
}
