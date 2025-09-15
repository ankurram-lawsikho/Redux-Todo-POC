import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/slices/uiSlice';
import { clearTodos } from '../store/slices/todosSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { theme } = useSelector((state) => state.ui);
  const { items: todos } = useSelector((state) => state.todos);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all todos?')) {
      dispatch(clearTodos());
    }
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <h1 className="logo">📝 Redux Toolkit Todo</h1>
          
          <div className="header-actions">
            <span className="todo-count">
              {todos.length} {todos.length === 1 ? 'todo' : 'todos'}
            </span>
            
            <button 
              className="theme-toggle"
              onClick={handleThemeToggle}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            
            {todos.length > 0 && (
              <button 
                className="clear-all-btn"
                onClick={handleClearAll}
                title="Clear all todos"
              >
                🗑️ Clear All
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
