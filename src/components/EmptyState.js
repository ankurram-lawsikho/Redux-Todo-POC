import React from 'react';

const EmptyState = () => {
  return (
    <div className="empty-state">
      <div className="empty-icon">📝</div>
      <h3>No todos yet</h3>
      <p>Add your first todo above to get started!</p>
    </div>
  );
};

export default EmptyState;
