# Realtime Collaborative Editor

A full-stack realtime collaborative document editor built with React, TypeScript, Socket.IO, Node.js, and Supabase.

The project focuses on realtime synchronization, collaborative editing architecture, modular frontend/backend structure, and scalable state management patterns.

---

# Features

- Realtime collaborative editing using Socket.IO
- Multi-user live presence system
- Typing indicators
- Live cursor position tracking
- Autosave functionality
- Document creation and deletion
- Persistent document storage with Supabase
- Modular React hooks architecture
- Scalable backend socket handler structure
- TypeScript-based frontend and backend
- Clean separation of concerns across services, hooks, components, and socket handlers

---

# Tech Stack

## Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Monaco Editor
- Socket.IO Client

## Backend
- Node.js
- Express
- Socket.IO
- TypeScript

## Database / Backend Services
- Supabase

---

# Architecture Highlights

## Frontend Architecture

The frontend was refactored into modular reusable layers:

- `hooks/`
  - realtime collaboration lifecycle
  - autosave
  - socket lifecycle
  - document watcher
  - username management

- `components/`
  - Sidebar
  - Topbar
  - PresencePanel
  - DocumentCard

- `utils/`
  - Monaco editor event setup
  - socket editor synchronization

- `types/`
  - shared TypeScript contracts

The goal was to move from a monolithic component structure into a maintainable and scalable architecture.

---

## Backend Architecture

The backend socket layer was modularized into:

- socket handlers
- document services
- room state management
- disconnect handling
- shared socket payload types

This improved maintainability and separation of realtime communication concerns.

---

# Realtime System Design

The editor uses Socket.IO rooms for collaborative synchronization.

Key realtime flows include:

1. User joins document room
2. Existing document content loads from Supabase
3. Monaco editor emits granular text changes
4. Socket server broadcasts changes to connected users
5. Clients apply remote operations in realtime
6. Autosave persists content periodically to Supabase
7. Presence and cursor events synchronize active collaborators

---

# Challenges Solved

- Realtime editor synchronization
- Avoiding duplicate socket listeners
- Managing socket lifecycle cleanup
- Handling async race conditions during document creation
- Modularizing large React components into reusable hooks
- Maintaining editor state consistency during remote updates
- Presence synchronization across multiple tabs/users

---

# Folder Structure

frontend/
├── components/
├── hooks/
├── pages/
├── types/
├── utils/

backend/
├── socket/
│   ├── handlers/
├── services/
├── types/

---

# Environment Variables

## Frontend

VITE_BACKEND_URL=
VITE_SUPABASE_URL=
VITE_SUPABASE_KEY=

## Backend

FRONTEND_URL=
SUPABASE_URL=
SUPABASE_SERVICE_KEY=

---

# Local Setup

## Frontend

cd frontend
npm install
npm run dev

## Backend

cd backend
npm install
npm run dev

---

# Future Improvements

- Authentication & authorization
- Shareable collaboration links
- Rich text editing support
- Operational Transform / CRDT synchronization
- Advanced cursor rendering
- Role-based permissions
- Deployment pipeline

---

# Screenshots

Add screenshots here after pushing to GitHub.

Example:

- Dashboard
- Live collaboration
- Presence system
- Monaco editor workspace

---

# License

MIT