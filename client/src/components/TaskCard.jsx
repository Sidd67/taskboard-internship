const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  const formatDate = (date) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
    });
  };

  return (
    <div className={`task-card priority-${task.priority}`} onClick={() => onEdit(task)}>
      <div className="task-card-header">
        <span className="task-title">{task.title}</span>
        <div className="task-card-actions" onClick={e => e.stopPropagation()}>
          <button
            className="task-action-btn edit"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            ✏️
          </button>
          <button
            className="task-action-btn delete"
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
        {task.dueDate && (
          <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
            📅 {isOverdue ? '⚠️ ' : ''}{formatDate(task.dueDate)}
          </span>
        )}
      </div>

      {task.tags && task.tags.length > 0 && (
        <div className="tags-list">
          {task.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="tag">#{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskCard;
