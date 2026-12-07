export default function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  const due = new Date(task.dueDate);
  const overdue = task.status !== "Completed" && due < new Date().setHours(0, 0, 0, 0);

  return (
    <div className={`task-card ${task.status === "Completed" ? "done" : ""}`}>
      <div className="task-top">
        <h3 className="task-title">{task.title}</h3>
        <span className={`badge priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        <span className={overdue ? "overdue" : ""}>
          Due: {due.toLocaleDateString()} {overdue && "(Overdue)"}
        </span>
        <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
      </div>

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <div>
          <button className="btn btn-outline btn-sm" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="btn btn-danger btn-sm" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}