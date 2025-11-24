import React, { useState } from 'react';
import './AddTaskButton.css';

const AddTaskButton = ({ onAddTask, columnId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    color: '#667eea'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {
      const newTask = {
        id: `task-${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString()
      };
      onAddTask(columnId, newTask);
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        color: '#667eea'
      });
      setIsOpen(false);
    }
  };

  return (
    <>
      <button
        className="floating-add-btn"
        onClick={() => setIsOpen(true)}
        aria-label="Add task"
      >
        <span className="add-icon">+</span>
      </button>
      {isOpen && (
        <>
          <div className="modal-overlay" onClick={() => setIsOpen(false)} />
          <div className="add-task-modal">
            <div className="modal-header">
              <h3>Add New Task</h3>
              <button className="close-modal" onClick={() => setIsOpen(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="task-form">
              <input
                type="text"
                placeholder="Task title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="form-input"
                required
                autoFocus
              />
              <textarea
                placeholder="Task description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="form-textarea"
                rows="4"
              />
              <div className="form-row">
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="form-select"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                  <option value="urgent">Urgent</option>
                </select>
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="form-color"
                />
              </div>
              <button type="submit" className="submit-btn">Add Task</button>
            </form>
          </div>
        </>
      )}
    </>
  );
};

export default AddTaskButton;

