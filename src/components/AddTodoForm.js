import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo } from '../store/slices/todosSlice';
import { addNotification } from '../store/slices/uiSlice';

const AddTodoForm = () => {
  const [todoText, setTodoText] = useState('');
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.todos);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!todoText.trim()) {
      dispatch(addNotification({
        message: 'Please enter a todo item',
        type: 'warning'
      }));
      return;
    }

    try {
      await dispatch(addTodo(todoText.trim())).unwrap();
      setTodoText('');
      dispatch(addNotification({
        message: 'Todo added successfully!',
        type: 'success'
      }));
    } catch (error) {
      dispatch(addNotification({
        message: `Failed to add todo: ${error}`,
        type: 'error'
      }));
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          placeholder="What needs to be done?"
          className="todo-input"
          disabled={loading}
        />
        <button 
          type="submit" 
          className="add-btn"
          disabled={loading || !todoText.trim()}
        >
          {loading ? 'Adding...' : 'Add Todo'}
        </button>
      </div>
    </form>
  );
};

export default AddTodoForm;
