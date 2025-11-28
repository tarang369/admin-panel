# Workflow Management System

A React application for visualizing workflows and managing system operations. The app comes with two main views: a Workflow Studio for monitoring workflow nodes and an Admin Console for system management.

## What This Does

### Workflow Studio
- Visual canvas showing workflow nodes and their relationships
- Real-time status updates (idle, running, completed, failed)
- Click on any node to see detailed information and logs
- Interactive visualization of workflow dependencies

### Admin Console
- System health monitoring with live metrics (CPU usage, API latency, jobs processed)
- Workflow management interface
- Role-based access control with different permission levels
- Login system with three roles: Admin, Analyst, and Viewer

**Roles:**
- **Admin** - Full access to view, edit, delete, and create workflows
- **Analyst** - Can view and edit workflows
- **Viewer** - Read-only access

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the App

Start the development server:
```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

### Building for Production

```bash
npm run build
```

The optimized files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── admin/          # Admin dashboard components
│   ├── workflow/       # Workflow visualization components
│   └── Navigation.jsx  # Main navigation
├── stores/             # State management (Zustand)
├── hooks/              # Custom React hooks
├── services/           # Mock services for metrics and WebSocket
├── utils/              # Utility functions (RBAC)
└── App.jsx             # Main application component
```

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Notes

- The application uses mock services for metrics and WebSocket connections
- System metrics update every 3 seconds
- Workflow node status updates simulate real-time events every 2 seconds
- Role-based permissions control what actions users can perform in the admin panel
