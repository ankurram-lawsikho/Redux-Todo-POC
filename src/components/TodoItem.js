import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateTodo, deleteTodo } from '../store/slices/todosSlice';
import { addNotification } from '../store/slices/uiSlice';

const TodoItem = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);
  const dispatch = useDispatch();

  const handleToggleComplete = async () => {
    try {
      await dispatch(updateTodo({
        id: todo.id,
        updates: { completed: !todo.completed }
      })).unwrap();
      
      dispatch(addNotification({
        message: `Todo ${!todo.completed ? 'completed' : 'marked as pending'}!`,
        type: 'success'
      }));
    } catch (error) {
      dispatch(addNotification({
        message: `Failed to update todo: ${error}`,
        type: 'error'
      }));
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await dispatch(deleteTodo(todo.id)).unwrap();
        dispatch(addNotification({
          message: 'Todo deleted successfully!',
          type: 'success'
        }));
      } catch (error) {
        dispatch(addNotification({
          message: `Failed to delete todo: ${error}`,
          type: 'error'
        }));
      }
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.title);
  };

  const handleSaveEdit = async () => {
    if (!editText.trim()) {
      dispatch(addNotification({
        message: 'Todo title cannot be empty',
        type: 'warning'
      }));
      return;
    }

    try {
      await dispatch(updateTodo({
        id: todo.id,
        updates: { title: editText.trim() }
      })).unwrap();
      
      setIsEditing(false);
      dispatch(addNotification({
        message: 'Todo updated successfully!',
        type: 'success'
      }));
    } catch (error) {
      dispatch(addNotification({
        message: `Failed to update todo: ${error}`,
        type: 'error'
      }));
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditText(todo.title);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggleComplete}
          className="todo-checkbox"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleSaveEdit}
            className="edit-input"
            autoFocus
          />
        ) : (
          <span className="todo-title" onDoubleClick={handleEdit}>
            {todo.title}
          </span>
        )}
      </div>
      
      <div className="todo-actions">
        {!isEditing && (
          <>
            <button 
              onClick={handleEdit}
              className="edit-btn"
              title="Edit todo"
            >
              ✏️
            </button>
            <button 
              onClick={handleDelete}
              className="delete-btn"
              title="Delete todo"
            >
              🗑️
            </button>
          </>
        )}
      </div>
      
      {todo.createdAt && (
        <div className="todo-meta">
          <small>
            Created: {new Date(todo.createdAt).toLocaleDateString()}
          </small>
          {todo.updatedAt && (
            <small>
              • Updated: {new Date(todo.updatedAt).toLocaleDateString()}
            </small>
          )}
        </div>
      )}
      
      {todo.quote && (
        <div className="todo-quote">
          <div className="quote-icon">💬</div>
          <div className="quote-content">
            <blockquote>"{todo.quote.content}"</blockquote>
            <cite>— {todo.quote.author}</cite>
          </div>
        </div>
      )}
    </li>
  );
};

export default TodoItem;
