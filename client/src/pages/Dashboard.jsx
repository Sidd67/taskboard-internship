import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import TaskModal from '../components/TaskModal';

const Dashboard = ({ showToast }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data.tasks);
    } catch {
      showToast('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  const recentTasks = tasks.slice(0, 5);

  const handleSave = async (data, id) => {
    setSaving(true);
    try {
      if (id) {
        const res = await api.put(`/tasks/${id}`, data);
        setTasks(prev => prev.map(t => t._id === id ? res.data.task : t));
        showToast('Task updated!', 'success');
      } else {
        const res = await api.post('/tasks', data);
        setTasks(prev => [res.data.task, ...prev]);
        showToast('Task created!', 'success');
      }
      setModalOpen(false);
      setEditTask(null);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save task', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
      showToast('Task deleted', 'info');
    } catch {
      showToast('Failed to delete task', 'error');
    }
  };

  return (
    <>
      <div className="page-container">
        <div className="dashboard-header">
          <h1>Good day, {user?.name?.split(' ')[0]}! 👋</h1>
          <p>Here's what's happening with your tasks today.</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card purple">
            <div className="stat-icon">🎯</div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card cyan">
            <div className="stat-icon">📋</div>
            <div className="stat-value">{stats.todo}</div>
            <div className="stat-label">To Do</div>
          </div>
          <div className="stat-card pink">
            <div className="stat-icon">⚡</div>
            <div className="stat-value">{stats.inProgress}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card green">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{stats.done}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        {/* Progress bar */}
        {stats.total > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem 1.5rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Overall Progress</span>
                <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>
                  {Math.round((stats.done / stats.total) * 100)}%
                </span>
              </div>
              <div style={{
                height: '8px',
                background: 'var(--bg-input)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: `${(stats.done / stats.total) * 100}%`,
                  background: 'var(--gradient-main)',
                  borderRadius: '4px',
                  transition: 'width 0.5s ease',
                  boxShadow: 'var(--shadow-glow)'
                }} />
              </div>
            </div>
          </div>
        )}

        {/* Recent Tasks Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Recent Tasks</h2>
          <button
            className="btn btn-primary"
            style={{ width: 'auto', padding: '0.6rem 1.2rem' }}
            onClick={() => { setEditTask(null); setModalOpen(true); }}
          >
            + New Task
          </button>
        </div>

        {/* Recent tasks list */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <div className="loading-spinner-lg" style={{ margin: '0 auto 1rem' }} />
            Loading your tasks...
          </div>
        ) : recentTasks.length === 0 ? (
          <div style={{
            background: 'var(--bg-card)',
            border: '1px dashed var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '3rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              You have no tasks yet. Create your first one!
            </p>
            <button
              className="btn btn-primary"
              style={{ width: 'auto', padding: '0.75rem 2rem' }}
              onClick={() => { setEditTask(null); setModalOpen(true); }}
            >
              ✨ Create First Task
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recentTasks.map(task => (
              <div
                key={task._id}
                style={{
                  background: 'var(--gradient-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
                onClick={() => { setEditTask(task); setModalOpen(true); }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <span style={{ fontSize: '1.2rem' }}>
                  {task.status === 'done' ? '✅' : task.status === 'in-progress' ? '⚡' : '📋'}
                </span>
                <div style={{ flex: 1 }}>
                  <p style={{
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textDecoration: task.status === 'done' ? 'line-through' : 'none',
                    color: task.status === 'done' ? 'var(--text-muted)' : 'var(--text-primary)'
                  }}>
                    {task.title}
                  </p>
                  {task.description && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      {task.description.slice(0, 60)}{task.description.length > 60 ? '...' : ''}
                    </p>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
                  <button
                    className="btn btn-danger btn-sm btn-icon"
                    onClick={e => { e.stopPropagation(); handleDelete(task._id); }}
                    style={{ opacity: 0.7 }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <TaskModal
          task={editTask}
          onClose={() => { setModalOpen(false); setEditTask(null); }}
          onSave={handleSave}
          loading={saving}
        />
      )}
    </>
  );
};

export default Dashboard;
