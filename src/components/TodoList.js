import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';
import EmptyState from './EmptyState';

const TodoList = ({ todos }) => {
  const { filters } = useSelector((state) => state.ui);

  // Filter todos based on current filters
  const filteredTodos = todos.filter(todo => {
    const matchesStatus = filters.status === 'all' || 
      (filters.status === 'completed' && todo.completed) ||
      (filters.status === 'pending' && !todo.completed);
    
    const matchesSearch = !filters.search || 
      todo.title.toLowerCase().includes(filters.search.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  if (todos.length === 0) {
    return <EmptyState />;
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="no-results">
        <p>No todos match your current filters.</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <div className="todo-stats">
        <span>
          Showing {filteredTodos.length} of {todos.length} todos
        </span>
      </div>
      
      <ul className="todos">
        {filteredTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
