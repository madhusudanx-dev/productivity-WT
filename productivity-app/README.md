# Productivity App

A full-stack MERN (MongoDB, Express, React, Node.js) productivity application.

## Project Structure

- **backend/**: Contains the Node.js/Express backend code.
- **frontend/**: Contains the React frontend code (Vite).

## Prerequisites

- Node.js (v14 or higher recommended)
- npm (Node Package Manager)
- MongoDB (Local or Atlas URI)

## Installation & Running

### 1. Backend Setup

The backend dependencies are managed in the root `package.json`, but the server code resides in the `backend` directory.

1.  **Install Dependencies** (from the root directory):
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Make sure you have a `.env` file in the `backend/` directory with the following variables:
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    NODE_ENV=development
    ```

3.  **Run the Server**:
    Navigate to the `backend` directory and start the server:
    ```bash
    cd backend
    node server.js
    ```
    The server will start on port 5000 (or the port specified in your `.env`).

### 2. Frontend Setup

The frontend is a Vite-based React application located in the `frontend` directory.

1.  **Navigate to Frontend**:
    ```bash
    cd frontend
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run the Development Server**:
    ```bash
    npm run dev
    ```
    The frontend will typically run on `http://localhost:5173` (check the terminal output).

## API Endpoints

- **Auth**: `/api/auth`
- **Events**: `/api/events`
- **Tasks**: `/api/tasks`
- **Notes**: `/api/notes`
- **Visitors**: `/api/visitors`
