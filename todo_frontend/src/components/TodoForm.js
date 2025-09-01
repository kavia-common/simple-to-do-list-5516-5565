/**
 * Form component used for adding and editing todos.
 */
import React, { useState, useEffect } from 'react';

// PUBLIC_INTERFACE
export default function TodoForm({ initial, onCancel, onSubmit }) {
  /**
   * initial: { title, description }
   * onSubmit(data): called with { title, description }
   */
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initial?.title || '');
    setDescription(initial?.description || '');
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    onSubmit?.({ title: title.trim(), description: description.trim() });
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div role="alert" style={{ color: '#e53935', marginBottom: 6 }}>{error}</div>}
      <label>
        <div style={{ fontSize: 13, marginBottom: 6 }}>Title</div>
        <input
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Buy groceries"
          maxLength={200}
          autoFocus
        />
      </label>
      <label>
        <div style={{ fontSize: 13, margin: '10px 0 6px' }}>Description</div>
        <textarea
          className="textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details..."
        />
      </label>
      <div className="modal-footer">
        <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn">Save</button>
      </div>
    </form>
  );
}
