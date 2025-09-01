/**
 * TodoList renders a list of items with actions.
 */
import React from 'react';

// PUBLIC_INTERFACE
export default function TodoList({ items, onToggle, onEdit, onDelete }) {
  /** Renders empty state or list of todos */
  if (!items.length) {
    return <div className="empty">No todos to show.</div>;
  }

  return (
    <ul className="todo-list">
      {items.map((t) => (
        <li key={t.id} className={`todo-item ${t.completed ? 'completed' : ''}`}>
          <input
            id={`cb-${t.id}`}
            className="checkbox"
            type="checkbox"
            checked={!!t.completed}
            onChange={(e) => onToggle?.(t, e.target.checked)}
            aria-label={`Mark ${t.title} as ${t.completed ? 'incomplete' : 'completed'}`}
          />
          <label htmlFor={`cb-${t.id}`} className="todo-content">
            <h4 className="todo-title">{t.title}</h4>
            {t.description ? <p className="todo-desc">{t.description}</p> : null}
          </label>
          <div className="todo-actions">
            <button className="btn btn-outline" onClick={() => onEdit?.(t)}>Edit</button>
            <button className="btn btn-danger" onClick={() => onDelete?.(t)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
