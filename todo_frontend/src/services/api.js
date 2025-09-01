//
// Simple API client for Todo operations integrating with backend todo_database.
// Uses fetch; expects backend routes under `${baseUrl}/todos`.
//
const baseUrl = process.env.REACT_APP_API_BASE || '/api';

async function request(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API ${options.method || 'GET'} ${path} failed: ${res.status} ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

// PUBLIC_INTERFACE
export async function listTodos() {
  /** Fetch all todos */
  return request('/todos');
}

// PUBLIC_INTERFACE
export async function createTodo(data) {
  /** Create a new todo: { title, description } */
  return request('/todos', { method: 'POST', body: JSON.stringify(data) });
}

// PUBLIC_INTERFACE
export async function updateTodo(id, data) {
  /** Update fields for todo */
  return request(`/todos/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}

// PUBLIC_INTERFACE
export async function deleteTodo(id) {
  /** Delete todo by id */
  return request(`/todos/${id}`, { method: 'DELETE' });
}

// PUBLIC_INTERFACE
export async function toggleCompleted(id, completed) {
  /** Mark completed state */
  return updateTodo(id, { completed });
}
