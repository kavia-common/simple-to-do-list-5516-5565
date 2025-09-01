import React from 'react';
import './App.css';
import TodoApp from './components/TodoApp';

/**
 * Root App component mounting the TodoApp.
 * Minimal wrapper to keep index.js stable.
 */
// PUBLIC_INTERFACE
function App() {
  /** Renders the TodoApp which holds the main application UI */
  return (
    <div className="App">
      <TodoApp />
    </div>
  );
}

export default App;
