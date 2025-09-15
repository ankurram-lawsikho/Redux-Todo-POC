import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos } from './store/slices/todosSlice';
import TodoList from './components/TodoList';
import AddTodoForm from './components/AddTodoForm';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import Header from './components/Header';
import ExternalDataDemo from './components/ExternalDataDemo';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { items: todos, loading, error } = useSelector((state) => state.todos);
  const { theme } = useSelector((state) => state.ui);
  const [activeTab, setActiveTab] = useState('todos');

  useEffect(() => {
    // Fetch todos when the app loads
    dispatch(fetchTodos());
  }, [dispatch]);

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleRetry = () => {
    dispatch(fetchTodos());
  };

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <h1>Redux Toolkit Demo App</h1>
          <p className="subtitle">
            Demonstrating async thunks with both simulated API calls and real external APIs
          </p>
          
          {/* Tab Navigation */}
          <div className="tab-navigation">
            <button 
              className={`tab-btn ${activeTab === 'todos' ? 'active' : ''}`}
              onClick={() => setActiveTab('todos')}
            >
              📝 Todo App
            </button>
            <button 
              className={`tab-btn ${activeTab === 'external' ? 'active' : ''}`}
              onClick={() => setActiveTab('external')}
            >
              🌐 External APIs
            </button>
          </div>

          {/* Todo Tab */}
          {activeTab === 'todos' && (
            <div className="tab-content">
              <AddTodoForm />
              
              {loading && <LoadingSpinner />}
              
              {error && (
                <ErrorMessage 
                  message={error} 
                  onRetry={handleRetry}
                />
              )}
              
              <TodoList todos={todos} />
            </div>
          )}

          {/* External API Tab */}
          {activeTab === 'external' && (
            <div className="tab-content">
              <ExternalDataDemo />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
