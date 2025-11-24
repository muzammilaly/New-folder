import React, { useState } from 'react';
import TaskCard from './TaskCard';
import './Column.css';

const Column = ({
  column,
  tasks,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onUpdateColumn,
  onDeleteColumn,
  index
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(column.title);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    onDragOver(e);
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDraggingOver(false);
  };

  const handleDrop = (e) => {
    setIsDraggingOver(false);
    onDrop(e, column.id);
    
    // Add spring-bounce animation to the column
    const columnElement = e.currentTarget;
    columnElement.style.animation = 'springBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    setTimeout(() => {
      columnElement.style.animation = '';
    }, 600);
  };

  const handleTitleSubmit = () => {
    if (title.trim()) {
      onUpdateColumn(column.id, { title: title.trim() });
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleTitleSubmit();
    } else if (e.key === 'Escape') {
      setTitle(column.title);
      setIsEditing(false);
    }
  };

  const handleTaskReorder = (taskId, newIndex) => {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1 || taskIndex === newIndex) return;

    const newTasks = [...tasks];
    const [moved] = newTasks.splice(taskIndex, 1);
    newTasks.splice(newIndex, 0, moved);

    onUpdateColumn(column.id, { tasks: newTasks });
  };

  return (
    <div
      className={`column ${isDraggingOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{ '--column-index': index }}
    >
      <div className="column-header">
        {isEditing ? (
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleSubmit}
            onKeyDown={handleKeyPress}
            className="column-title-input"
            autoFocus
          />
        ) : (
          <h2
            className="column-title"
            onClick={() => setIsEditing(true)}
            title="Click to edit"
          >
            {column.title}
          </h2>
        )}
        <div className="column-actions">
          <span className="task-count">{tasks.length}</span>
          <button
            className="delete-column-btn"
            onClick={() => onDeleteColumn(column.id)}
            title="Delete column"
          >
            ×
          </button>
        </div>
      </div>
      <div className="tasks-container">
        {tasks.map((task, taskIndex) => (
          <TaskCard
            key={task.id}
            task={task}
            columnId={column.id}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onUpdate={onUpdateTask}
            onDelete={onDeleteTask}
            onReorder={handleTaskReorder}
            index={taskIndex}
          />
        ))}
      </div>
      <div className="column-footer">
        <button
          className="add-task-btn"
          onClick={() => {
            const newTask = {
              id: `task-${Date.now()}`,
              title: 'New Task',
              description: 'Click to edit description',
              priority: 'medium',
              color: '#667eea',
              createdAt: new Date().toISOString()
            };
            onAddTask(column.id, newTask);
          }}
        >
          + Add Task
        </button>
      </div>
    </div>
  );
};

export default Column;

