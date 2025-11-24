# Interactive Kanban Board

A visually stunning, highly interactive Kanban Board built with React and the native Drag-and-Drop API.

## Features

### 🎨 Design & Aesthetics
- **Glassmorphism UI**: Translucent panels with frosted blur effects and glowing borders
- **Neon-Pastel Color Palette**: Beautiful gradient backgrounds with animated color shifts
- **Light/Dark Mode**: Smooth morphing transition between themes
- **3D Animations**: Cards lift with 3D tilt effects during drag operations

### 📋 Board Features
- **Editable Columns**: Add, rename, reorder, and delete columns
- **Three Default Columns**: "To Do", "In Progress", "Done"
- **Dynamic Drop Zones**: Columns glow when cards hover over them
- **Spring-Bounce Effects**: Smooth animations when cards are dropped

### 🎯 Task Cards
- **Draggable Tasks**: Smooth, magnetic-like drag animations
- **Rich Task Details**: Title, description, priority badge, color tag, and creation date
- **Inline Editing**: Click any card to edit its details
- **Priority Levels**: Low, Medium, High, Urgent with color-coded badges
- **Custom Colors**: Each task can have a custom color tag

### 🔍 Search & Navigation
- **Live Search**: Fuzzy-filtering of tasks as you type
- **Multiple Boards**: Sidebar navigation with multiple board support
- **Activity Feed**: Real-time updates showing task movements and changes

### ✨ Micro-Interactions
- **Ripple Effects**: Click animations on buttons and cards
- **Hover Animations**: Playful hover effects throughout
- **Smooth Transitions**: All interactions use smooth cubic-bezier animations

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Usage

### Adding Tasks
- Click the "+ Add Task" button at the bottom of any column
- Or click on an existing task to edit it

### Moving Tasks
- Drag and drop tasks between columns
- Tasks can be reordered within the same column

### Managing Columns
- Click on a column title to rename it
- Use the "×" button to delete a column
- Click "+ Add Column" to create a new column

### Searching
- Type in the search bar to filter tasks in real-time
- Search matches both task titles and descriptions

### Switching Boards
- Use the sidebar to switch between different boards
- Click "+ New Board" to create additional boards

### Theme Toggle
- Click the sun/moon icon to switch between light and dark modes

## Technologies Used

- **React 18**: Modern React with hooks
- **Native Drag-and-Drop API**: No external drag-and-drop libraries
- **CSS3**: Advanced animations, glassmorphism, and 3D transforms
- **LocalStorage**: Persistent data storage

## Browser Support

Works best in modern browsers that support:
- CSS backdrop-filter
- CSS 3D transforms
- Native Drag-and-Drop API

## License

MIT

