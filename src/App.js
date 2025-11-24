import React, { useState, useEffect } from 'react';
import KanbanBoard from './components/KanbanBoard';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import ActivityFeed from './components/ActivityFeed';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

function App() {
  const [boards, setBoards] = useState([
    { id: '1', name: 'Main Board', icon: '📋' },
    { id: '2', name: 'Personal', icon: '👤' },
    { id: '3', name: 'Work', icon: '💼' }
  ]);
  const [activeBoardId, setActiveBoardId] = useState('1');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activities, setActivities] = useState([]);

  const addActivity = (message) => {
    const newActivity = {
      id: Date.now(),
      message,
      timestamp: new Date()
    };
    setActivities(prev => [newActivity, ...prev].slice(0, 10));
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <Sidebar
        boards={boards}
        activeBoardId={activeBoardId}
        onSelectBoard={setActiveBoardId}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onAddBoard={(board) => setBoards([...boards, board])}
      />
      <div className="main-content">
        <header className="app-header">
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <ThemeToggle isDarkMode={isDarkMode} onToggle={setIsDarkMode} />
        </header>
        <KanbanBoard
          boardId={activeBoardId}
          searchQuery={searchQuery}
          onActivity={addActivity}
        />
      </div>
      <ActivityFeed activities={activities} />
    </div>
  );
}

export default App;

