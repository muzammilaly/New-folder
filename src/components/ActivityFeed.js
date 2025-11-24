import React, { useEffect, useState } from 'react';
import './ActivityFeed.css';

const ActivityFeed = ({ activities }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (activities.length === 0) return null;

  const formatTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now - time) / 1000);

    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return time.toLocaleDateString();
  };

  return (
    <div className={`activity-feed ${isExpanded ? 'expanded' : ''}`}>
      <button
        className="activity-toggle"
        onClick={() => setIsExpanded(!isExpanded)}
        title={isExpanded ? 'Collapse' : 'Expand activity feed'}
      >
        <span className="activity-icon">📋</span>
        {isExpanded && <span className="activity-count">{activities.length}</span>}
      </button>
      {isExpanded && (
        <div className="activity-content">
          <div className="activity-header">
            <h3>Activity Feed</h3>
            <button className="close-activity" onClick={() => setIsExpanded(false)}>×</button>
          </div>
          <div className="activity-list">
            {activities.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-message">{activity.message}</div>
                <div className="activity-time">{formatTime(activity.timestamp)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;

