import React, { useState, useEffect } from 'react';
import Column from './Column';
import './KanbanBoard.css';

const KanbanBoard = ({ boardId, searchQuery, onActivity }) => {
  const [columns, setColumns] = useState([
    { id: 'todo', title: 'To Do', tasks: [] },
    { id: 'inprogress', title: 'In Progress', tasks: [] },
    { id: 'done', title: 'Done', tasks: [] }
  ]);

  // Load data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`kanban-${boardId}`);
    if (saved) {
      setColumns(JSON.parse(saved));
    }
  }, [boardId]);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(`kanban-${boardId}`, JSON.stringify(columns));
  }, [columns, boardId]);

  const handleDragStart = (e, taskId, sourceColumnId) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify({ taskId, sourceColumnId }));
    e.target.style.opacity = '0.5';
  };

  const handleDragEnd = (e) => {
    e.target.style.opacity = '1';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetColumnId) => {
    e.preventDefault();
    const data = JSON.parse(e.dataTransfer.getData('text/plain'));
    const { taskId, sourceColumnId } = data;

    if (sourceColumnId === targetColumnId) return;

    setColumns(prevColumns => {
      const newColumns = [...prevColumns];
      const sourceColumn = newColumns.find(col => col.id === sourceColumnId);
      const targetColumn = newColumns.find(col => col.id === targetColumnId);
      const task = sourceColumn.tasks.find(t => t.id === taskId);

      if (task) {
        sourceColumn.tasks = sourceColumn.tasks.filter(t => t.id !== taskId);
        targetColumn.tasks.push(task);
        onActivity(`Task "${task.title}" moved from ${sourceColumn.title} → ${targetColumn.title}`);
      }

      return newColumns;
    });
  };

  const handleAddTask = (columnId, task) => {
    setColumns(prevColumns =>
      prevColumns.map(col =>
        col.id === columnId
          ? { ...col, tasks: [...col.tasks, task] }
          : col
      )
    );
    const column = columns.find(col => col.id === columnId);
    onActivity(`Task "${task.title}" added to ${column.title}`);
  };

  const handleUpdateTask = (columnId, taskId, updates) => {
    setColumns(prevColumns =>
      prevColumns.map(col =>
        col.id === columnId
          ? {
              ...col,
              tasks: col.tasks.map(task =>
                task.id === taskId ? { ...task, ...updates } : task
              )
            }
          : col
      )
    );
  };

  const handleDeleteTask = (columnId, taskId) => {
    setColumns(prevColumns =>
      prevColumns.map(col =>
        col.id === columnId
          ? { ...col, tasks: col.tasks.filter(t => t.id !== taskId) }
          : col
      )
    );
  };

  const handleAddColumn = () => {
    const newColumn = {
      id: `column-${Date.now()}`,
      title: 'New Column',
      tasks: []
    };
    setColumns([...columns, newColumn]);
    onActivity('New column added');
  };

  const handleUpdateColumn = (columnId, updates) => {
    setColumns(prevColumns =>
      prevColumns.map(col =>
        col.id === columnId ? { ...col, ...updates } : col
      )
    );
  };

  const handleDeleteColumn = (columnId) => {
    if (columns.length <= 1) return;
    setColumns(prevColumns => prevColumns.filter(col => col.id !== columnId));
    onActivity('Column deleted');
  };

  const handleReorderColumn = (fromIndex, toIndex) => {
    const newColumns = [...columns];
    const [moved] = newColumns.splice(fromIndex, 1);
    newColumns.splice(toIndex, 0, moved);
    setColumns(newColumns);
  };

  const filterTasks = (tasks) => {
    if (!searchQuery) return tasks;
    const query = searchQuery.toLowerCase();
    return tasks.filter(task =>
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query)
    );
  };

  return (
    <div className="kanban-board">
      <div className="board-header">
        <h1 className="board-title">Kanban Board</h1>
        <button className="add-column-btn" onClick={handleAddColumn}>
          + Add Column
        </button>
      </div>
      <div className="columns-container">
        {columns.map((column, index) => (
          <Column
            key={column.id}
            column={column}
            tasks={filterTasks(column.tasks)}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
            onUpdateColumn={handleUpdateColumn}
            onDeleteColumn={handleDeleteColumn}
            onReorderColumn={handleReorderColumn}
            index={index}
            totalColumns={columns.length}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;

