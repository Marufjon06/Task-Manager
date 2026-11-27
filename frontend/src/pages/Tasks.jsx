import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { getError } from '../api.js';
import { CheckIcon } from './AuthLayout.jsx';

export default function Tasks() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const userName = localStorage.getItem('userName');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  // Xatoni ko'rsatadi; token yaroqsiz bo'lsa, chiqarib yuboradi
  const handleError = (err) => {
    if (err.response?.status === 401) return logout();
    setError(getError(err));
  };

  // Sahifa ochilganda vazifalarni bazadan olamiz
  useEffect(() => {
    api.get('/tasks')
      .then(({ data }) => setTasks(data))
      .catch(handleError)
      .finally(() => setLoading(false));
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError('');
    try {
      const { data } = await api.post('/tasks', { title });
      setTasks([data, ...tasks]);
      setTitle('');
    } catch (err) { handleError(err); }
  };

  const toggleTask = async (task) => {
    setError('');
    try {
      const { data } = await api.put(`/tasks/${task._id}`, { completed: !task.completed });
      setTasks(tasks.map((t) => (t._id === data._id ? data : t)));
    } catch (err) { handleError(err); }
  };

  const startEdit = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;
    setError('');
    try {
      const { data } = await api.put(`/tasks/${editId}`, { title: editTitle });
      setTasks(tasks.map((t) => (t._id === data._id ? data : t)));
      setEditId(null);
    } catch (err) { handleError(err); }
  };

  const deleteTask = async (id) => {
    setError('');
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) { handleError(err); }
  };

  const total = tasks.length;
  const openCount = tasks.filter((t) => !t.completed).length;
  const doneCount = total - openCount;
  const percent = total ? Math.round((doneCount / total) * 100) : 0;

  let summary = "Birinchi vazifangizni qo'shing.";
  if (total > 0 && openCount === 0) summary = "Hammasi bajarildi. Zo'r ish!";
  else if (openCount > 0) summary = `${openCount} ta ish qoldi.`;

  return (
    <div className="tasks-page">
      <header className="tasks-head">
        <div className="tasks-head-inner">
          <div className="head-row">
            <div className="brand">
              <span className="brand-mark"><CheckIcon size={18} /></span>
              Vazifalar
            </div>
            <button className="btn-light" onClick={logout}>Chiqish</button>
          </div>

          <h1>Salom, {userName || "do'stim"}!</h1>
          <p className="head-text">{summary}</p>

          {total > 0 && (
            <>
              <div
                className="progress"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                aria-label="Bajarilgan vazifalar"
              >
                <span style={{ width: `${percent}%` }} />
              </div>
              <p className="progress-label">{doneCount} / {total} bajarildi</p>
            </>
          )}
        </div>
      </header>

      <main className="tasks-body">
        <form className="add" onSubmit={addTask}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Yangi vazifa yozing..."
            maxLength={100}
            aria-label="Yangi vazifa"
          />
          <button className="btn">Qo'shish</button>
        </form>

        {error && <p className="error" role="alert">{error}</p>}

        {loading ? (
          <p className="muted note">Yuklanmoqda...</p>
        ) : total === 0 ? (
          <p className="empty">Hozircha vazifa yo'q. Yuqoridagi maydonga birinchisini yozing.</p>
        ) : (
          <ul className="list">
            {tasks.map((task) => (
              <li key={task._id} className={task.completed ? 'item done' : 'item'}>
                <input
                  type="checkbox"
                  className="check"
                  checked={task.completed}
                  onChange={() => toggleTask(task)}
                  aria-label={`"${task.title}" bajarildi`}
                />

                {editId === task._id ? (
                  <form className="edit" onSubmit={saveEdit}>
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      maxLength={100}
                      autoFocus
                      aria-label="Vazifa nomini tahrirlash"
                    />
                    <button className="act">Saqlash</button>
                    <button type="button" className="act quiet" onClick={() => setEditId(null)}>
                      Bekor qilish
                    </button>
                  </form>
                ) : (
                  <>
                    <span className="title">{task.title}</span>
                    <button className="act" onClick={() => startEdit(task)}>Tahrirlash</button>
                    <button className="act danger" onClick={() => deleteTask(task._id)}>O'chirish</button>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
