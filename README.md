# Pass-OP

A modern full-stack password manager built with React, Tailwind CSS, Vite, Express, and MongoDB.

## Project Overview

`Pass-OP` is a password management web application that lets users securely store and manage website credentials in a local database. The frontend provides an easy-to-use interface for adding, editing, deleting, and copying passwords, while the backend exposes a simple REST API to persist data in MongoDB.

## Key Features

- Add new password entries with website URL, first name, last name, and password.
- Edit existing password entries and update stored records.
- Delete saved credentials.
- Copy saved data to clipboard for fast use.
- Show stored credentials in a responsive table layout.
- Uses toast notifications for feedback on save, delete, and copy actions.

## Technology Stack

- Frontend:
  - React 19
  - Vite
  - Tailwind CSS
  - React Toastify
  - UUID for unique frontend IDs
- Backend:
  - Node.js
  - Express
  - MongoDB (native driver)
  - CORS
  - body-parser
  - dotenv

## Folder Structure

- `src/` - React application source files
  - `App.jsx` - root React component
  - `main.jsx` - React entry point
  - `components/` - UI components (`Navbar`, `Manager`, `Footer`)
- `backend/` - Express backend server
  - `server.js` - API routes and MongoDB connection code
- `public/` - static assets and icons used by the app
- `package.json` - frontend package configuration
- `backend/package.json` - backend package configuration
- `index.html` - application HTML shell

## How It Works

- The frontend renders a password form and a dynamic table of saved items.
- The `Manager` component fetches password data from the backend at startup.
- On save, the application sends a POST request to create a new record, or a PUT request when updating an existing record.
- The backend stores data in a local MongoDB database named `Pass-OP`, collection `passwords`.
- The backend also supports deleting records via a DELETE request.

## Setup and Run

### Prerequisites

- Node.js installed
- MongoDB running locally on `mongodb://localhost:27017`

### Install frontend dependencies

```bash
cd C:\Users\DELL\OneDrive\Desktop\password\Password-Manager-db
npm install
```

### Install backend dependencies

```bash
cd backend
npm install
```

### Start the backend server

```bash
cd backend
npm start
```

### Start the frontend development server

```bash
cd C:\Users\DELL\OneDrive\Desktop\password\Password-Manager-db
npm run dev
```

Open the app in your browser at the URL shown by Vite (usually `http://localhost:5173`).

## Notes for Interviewers

- This app is designed as a lightweight full-stack proof of concept with clean separation between frontend and backend.
- The front-end uses React functional components, hooks, and local component state for data handling.
- The backend uses Express and the MongoDB native driver to keep the API simple and maintainable.
- The app includes real-world user experience touches like toast notifications, password visibility toggle, and clipboard copy actions.

## Potential Improvements

- Add authentication and user accounts for secure multi-user storage.
- Encrypt passwords before saving to the database.
- Add search and filtering support for stored items.
- Improve error handling and validation on both frontend and backend.
- Add unit or integration tests for frontend components and API routes.

## License

This repository is provided as a sample project and can be adapted for learning or portfolio use.
