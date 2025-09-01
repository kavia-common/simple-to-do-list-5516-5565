/**
 * Main Todo application component.
 * Provides:
 * - Header with app name and Add button
 * - Filter controls (All, Active, Completed)
 * - List of todos
 * - Modal dialogs for adding/editing
 * - Backend integration via services/api
 */
import React, { useEffect, useMemo, useState } from 'react';
import Modal from './Modal';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import { listTodos, createTodo, updateTodo, deleteTodo, toggleCompleted } from '../services/api';

const FILTERS = ['all', 'active', 'completed'];

// PUBLIC_INTERFACE
export default function TodoApp() {
  /**
   * Handles CRUD interactions and UI state
   */
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    // Initial load
    (async () => {
      try {
        setLoading(true);
        const data = await listTodos();
        setTodos(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(e.message || 'Failed to load todos.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => !!t.completed);
    return todos;
  }, [todos, filter]);

  const handleAdd = async (data) => {
    try {
      const created = await createTodo({ title: data.title, description: data.description || '' });
      setTodos(prev => [created, ...prev]);
      setAddOpen(false);
    } catch (e) {
      alert(e.message);
    }
  };

  const handleEdit = async (data) => {
    try {
      const updated = await updateTodo(editing.id, { title: data.title, description: data.description || '' });
      setTodos(prev => prev.map(t => (t.id === editing.id ? updated : t)));
      setEditOpen(false);
      setEditing(null);
    } catch (e) {
      alert(e.message);
    }
  };

  const handleToggle = async (item, completed) => {
    try {
      // optimistically update
      setTodos(prev => prev.map(t => (t.id === item.id ? { ...t, completed } : t)));
      const updated = await toggleCompleted(item.id, completed);
      setTodos(prev => prev.map(t => (t.id === item.id ? updated : t)));
    } catch (e) {
      // revert on failure
      setTodos(prev => prev.map(t => (t.id === item.id ? { ...t, completed: !completed } : t)));
      alert(e.message);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm('Delete this todo?')) return;
    try {
      await deleteTodo(item.id);
      setTodos(prev => prev.filter(t => t.id !== item.id));
    } catch (e) {
      alert(e.message);
    }
  };

  const openEdit = (item) => {
    setEditing(item);
    setEditOpen(true);
  };

  return (
    <>
      <header className="header">
        <div className="brand">
          <h1 className="title">Todo</h1>
          <span className="subtitle">Minimal, light, productive</span>
        </div>
        <div className="controls">
          <button className="btn" onClick={() => setAddOpen(true)}>+ Add Task</button>
        </div>
      </header>

      <main className="container">
        <section>
          <div className="filters" role="tablist" aria-label="Filter todos">
            {FILTERS.map(f => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`filter-chip ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="card" aria-live="polite">
            {loading ? (
              <div className="empty">Loading...</div>
            ) : error ? (
              <div className="empty" role="alert" style={{ color: '#e53935' }}>{error}</div>
            ) : (
              <TodoList
                items={filtered}
                onToggle={handleToggle}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            )}
          </div>
        </section>
      </main>

      <Modal open={addOpen} title="Add Task" onClose={() => setAddOpen(false)}>
        <TodoForm
          onCancel={() => setAddOpen(false)}
          onSubmit={handleAdd}
        />
      </Modal>

      <Modal open={editOpen} title="Edit Task" onClose={() => setEditOpen(false)}>
        <TodoForm
          initial={editing}
          onCancel={() => setEditOpen(false)}
          onSubmit={handleEdit}
        />
      </Modal>
    </>
  );
}
