import { Link } from 'react-router-dom';
import { CheckIcon } from './AuthLayout.jsx';

export default function Welcome() {
  const name = localStorage.getItem('userName');

  return (
    <main className="center-page">
      <div className="welcome-card">
        <span className="badge"><CheckIcon size={34} /></span>
        <h1>Xush kelibsiz, {name}!</h1>
        <p className="muted">Hisobingiz yaratildi. Birinchi vazifangizni qo'shishga tayyormisiz?</p>
        <Link to="/tasks" className="btn block">Vazifalarga o'tish</Link>
      </div>
    </main>
  );
}
