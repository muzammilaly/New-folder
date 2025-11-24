import React, { useState } from 'react';
import './TaskCard.css';

const PRIORITY_COLORS = {
  low: '#4ade80',
  medium: '#fbbf24',
  high: '#f87171',
  urgent: '#ef4444'
};

const TaskCard = ({
  task,
  columnId,
  onDragStart,
  onDragEnd,
  onUpdate,
  onDelete,
  index
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
    priority: task.priority,
    color: task.color
  });

  const handleDragStart = (e) => {
    setIsHovered(false);
    const card = e.currentTarget;
    card.classList.add('dragging');
    onDragStart(e, task.id, columnId);
    e.dataTransfer.setData('text/plain', JSON.stringify({ taskId: task.id, sourceColumnId: columnId }));
    e.dataTransfer.effectAllowed = 'move';
    
    // Create a custom drag image
    const dragImage = card.cloneNode(true);
    dragImage.style.opacity = '0.8';
    dragImage.style.transform = 'rotate(5deg) rotateX(10deg) scale(1.15)';
    document.body.appendChild(dragImage);
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    e.dataTransfer.setDragImage(dragImage, e.offsetX, e.offsetY);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleDragEnd = (e) => {
    const card = e.currentTarget;
    card.classList.remove('dragging');
    card.classList.add('dropped');
    setTimeout(() => {
      card.classList.remove('dropped');
    }, 500);
    onDragEnd(e);
  };

  const handleClick = () => {
    if (!isEditing) {
      setIsEditing(true);
    }
  };

  const handleSave = () => {
    onUpdate(columnId, task.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      color: task.color
    });
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      className={`task-card ${isHovered ? 'hovered' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{
        '--task-color': task.color,
        '--priority-color': PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.medium,
        '--card-index': index
      }}
    >
      {isEditing ? (
        <div className="task-edit-form" onClick={(e) => e.stopPropagation()}>
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            className="edit-title"
            placeholder="Task title"
            autoFocus
          />
          <textarea
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
            className="edit-description"
            placeholder="Task description"
            rows="3"
          />
          <div className="edit-controls">
            <select
              value={editData.priority}
              onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
              className="edit-priority"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
            <input
              type="color"
              value={editData.color}
              onChange={(e) => setEditData({ ...editData, color: e.target.value })}
              className="edit-color"
            />
            <div className="edit-buttons">
              <button onClick={handleSave} className="save-btn">✓</button>
              <button onClick={handleCancel} className="cancel-btn">×</button>
              <button onClick={() => onDelete(columnId, task.id)} className="delete-btn">🗑</button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="task-header">
            <h3 className="task-title">{task.title}</h3>
            <button
              className="task-delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(columnId, task.id);
              }}
            >
              ×
            </button>
          </div>
          <p className="task-description">{task.description}</p>
          <div className="task-footer">
            <div className="task-meta">
              <span
                className="priority-badge"
                style={{ backgroundColor: PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.medium }}
              >
                {task.priority}
              </span>
              <span
                className="color-tag"
                style={{ backgroundColor: task.color }}
              />
              <span className="task-date">{formatDate(task.createdAt)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;

