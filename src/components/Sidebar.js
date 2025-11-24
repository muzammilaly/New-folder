import React, { useState } from 'react';
import './Sidebar.css';

const Sidebar = ({ boards, activeBoardId, onSelectBoard, isOpen, onToggle, onAddBoard }) => {
  const [isAddingBoard, setIsAddingBoard] = useState(false);
  const [newBoardName, setNewBoardName] = useState('');
  const [newBoardIcon, setNewBoardIcon] = useState('📋');

  const handleAddBoard = () => {
    if (newBoardName.trim()) {
      const newBoard = {
        id: `board-${Date.now()}`,
        name: newBoardName.trim(),
        icon: newBoardIcon
      };
      onAddBoard(newBoard);
      setNewBoardName('');
      setNewBoardIcon('📋');
      setIsAddingBoard(false);
    }
  };

  const icons = ['📋', '💼', '👤', '🎯', '🚀', '⭐', '🔥', '💡', '🎨', '📝'];

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onToggle} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">Boards</h2>
          <button className="sidebar-close" onClick={onToggle}>×</button>
        </div>
        <div className="boards-list">
          {boards.map((board) => (
            <button
              key={board.id}
              className={`board-item ${activeBoardId === board.id ? 'active' : ''}`}
              onClick={() => onSelectBoard(board.id)}
            >
              <span className="board-icon">{board.icon}</span>
              <span className="board-name">{board.name}</span>
            </button>
          ))}
        </div>
        {isAddingBoard ? (
          <div className="add-board-form">
            <div className="icon-selector">
              {icons.map((icon) => (
                <button
                  key={icon}
                  className={`icon-option ${newBoardIcon === icon ? 'selected' : ''}`}
                  onClick={() => setNewBoardIcon(icon)}
                >
                  {icon}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={newBoardName}
              onChange={(e) => setNewBoardName(e.target.value)}
              placeholder="Board name"
              className="board-name-input"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddBoard();
                if (e.key === 'Escape') setIsAddingBoard(false);
              }}
            />
            <div className="form-actions">
              <button onClick={handleAddBoard} className="confirm-btn">✓</button>
              <button onClick={() => setIsAddingBoard(false)} className="cancel-btn">×</button>
            </div>
          </div>
        ) : (
          <button className="add-board-btn" onClick={() => setIsAddingBoard(true)}>
            + New Board
          </button>
        )}
      </aside>
    </>
  );
};

export default Sidebar;

