import { useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import StatsCards from "../components/StatsCards";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import FilterBar from "../components/FilterBar";

const defaultFilters = {
  search: "",
  status: "",
  priority: "",
  sortBy: "createdAt",
  order: "desc",
};

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [filters, setFilters] = useState(defaultFilters);
  const [searchInput, setSearchInput] = useState("");

  // Load tasks and stats from the API
  const loadData = useCallback(async () => {
    try {
      setError("");
      const [tasksRes, statsRes] = await Promise.all([
        api.get("/tasks", { params: filters }),
        api.get("/tasks/stats"),
      ]);
      setTasks(tasksRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load tasks");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Runs on page load, and again whenever filters change
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Debounce: update filters.search 400ms after the user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) =>
        prev.search === searchInput ? prev : { ...prev, search: searchInput }
      );
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleFilterChange = (changes) => {
    setFilters((prev) => ({ ...prev, ...changes }));
  };

  const resetFilters = () => {
    setSearchInput("");
    setFilters(defaultFilters);
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "" ||
    filters.priority !== "" ||
    filters.sortBy !== "createdAt" ||
    filters.order !== "desc";

  // Form open/close
  const openCreate = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  // Create or update
  const handleSave = async (formData) => {
    if (editingTask) {
      await api.put(`/tasks/${editingTask._id}`, formData);
    } else {
      await api.post("/tasks", formData);
    }
    closeForm();
    loadData();
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/tasks/${id}/status`, { status });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete task");
    }
  };

  return (
    <>
      <Navbar />
      <main className="container">
        <div className="page-header">
          <h1>Dashboard</h1>
          <button className="btn btn-auto" onClick={openCreate}>
            + New Task
          </button>
        </div>

        <StatsCards stats={stats} />

        {error && <div className="error-msg">{error}</div>}

        <h2 className="section-title">Your Tasks</h2>

        <FilterBar
          searchInput={searchInput}
          onSearchChange={setSearchInput}
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {loading ? (
          <p className="muted">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <div className="empty">
            <p>
              {hasActiveFilters
                ? "No tasks match your search or filters."
                : 'No tasks yet. Click "+ New Task" to add your first one.'}
            </p>
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onEdit={openEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <TaskForm task={editingTask} onSave={handleSave} onClose={closeForm} />
      )}
    </>
  );
}