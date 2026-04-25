import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const COLUMNS = [
  { key: 'todo', label: 'To Do', dotClass: 'todo-dot', icon: '📋' },
  { key: 'in-progress', label: 'In Progress', dotClass: 'inprogress-dot', icon: '⚡' },
  { key: 'done', label: 'Done', dotClass: 'done-dot', icon: '✅' }
];

const Board = ({ showToast }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [saving, setSaving] = useState(false);
  const [filters, setFilters] = useState({ priority: 'all', search: '' });

  const fetchTasks = useCallback(async () => {
    try {
      const params = {};
      if (filters.priority !== 'all') params.priority = filters.priority;
      if (filters.search) params.search = filters.search;
      const res = await api.get('/tasks', { params });
      setTasks(res.data.tasks);
    } catch {
      showToast('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeout = setTimeout(() => { fetchTasks(); }, filters.search ? 400 : 0);
    return () => clearTimeout(timeout);
  }, [fetchTasks]);

  const getColumnTasks = (status) => tasks.filter(t => t.status === status);

  const openNew = (status = 'todo') => {
    setEditTask({ status });
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditTask(task);
    setModalOpen(true);
  };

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
    <div className="page-container">
      {/* Board Header */}
      <div className="board-header">
        <h1 className="board-title">🗂️ Kanban Board</h1>
        <div className="board-filters">
          {/* Search */}
          <div className="search-input-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={e => setFilters(prev => ({ ...prev, search: e.target.value }))}
            />
          </div>
          {/* Priority filter */}
          <select
            className="filter-select"
            value={filters.priority}
            onChange={e => setFilters(prev => ({ ...prev, priority: e.target.value }))}
          >
            <option value="all">All Priorities</option>
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
          {/* New Task */}
          <button
            className="btn btn-primary"
            style={{ width: 'auto', padding: '0.55rem 1.1rem', fontSize: '0.875rem' }}
            onClick={() => openNew()}
          >
            + New Task
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-screen" style={{ minHeight: '400px' }}>
          <div className="loading-spinner-lg" />
          <p style={{ color: 'var(--text-muted)' }}>Loading board...</p>
        </div>
      ) : (
        <div className="kanban-board">
          {COLUMNS.map(col => {
            const colTasks = getColumnTasks(col.key);
            return (
              <div key={col.key} className="kanban-column">
                <div className="column-header">
                  <div className="column-title">
                    <div className={`column-dot ${col.dotClass}`} />
                    {col.icon} {col.label}
                  </div>
                  <span className="column-count">{colTasks.length}</span>
                </div>

                <div className="tasks-list">
                  {colTasks.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-state-icon">
                        {col.key === 'todo' ? '📭' : col.key === 'in-progress' ? '💤' : '🎉'}
                      </div>
                      <p className="empty-state-text">
                        {col.key === 'done' ? 'Complete some tasks!' : 'No tasks here yet'}
                      </p>
                    </div>
                  ) : (
                    colTasks.map(task => (
                      <TaskCard
                        key={task._id}
                        task={task}
                        onEdit={openEdit}
                        onDelete={handleDelete}
                      />
                    ))
                  )}
                </div>

                <button
                  className="add-task-btn"
                  onClick={() => openNew(col.key)}
                >
                  + Add Task
                </button>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <TaskModal
          task={editTask}
          onClose={() => { setModalOpen(false); setEditTask(null); }}
          onSave={handleSave}
          loading={saving}
        />
      )}
    </div>
  );
};

export default Board;
