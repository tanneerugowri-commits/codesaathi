# Code Saathi (Mini Code Mentor)

## Features
- **Clean minimalistic design** (Olive & Maroon color scheme).
- **Dark Mode** toggle.
- **Floating AI Assistant (Saathi)** responding to keywords.
- **Code# Lab** for real execution of C and Python code.
- **Learn It** visual mentor mode with dynamic, animated visualizers for Variables, Loops, Pointers, Arrays, and Recursion.
- **Error Helper** tool with a progressive Smart Hint system.

## Project Structure
- `/frontend` - React Application (Vite framework)
- `/backend` - Node.js + Express API server (Code execution, Hint logic, AI Fallbacks, Mock Auth)

## Setup Instructions

### Prerequisites
- Node.js installed.
- (Optional but required for execution) Python and GCC (`gcc`) must be accessible in your system's PATH.

### Installation

1. Install Frontend Dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Install Backend Dependencies:
   ```bash
   cd backend
   npm install
   ```

### Running the App Locally

Start two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
node server.js
```
The backend server will run on `http://localhost:5000`.

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```
The frontend Vite server will typically run on `http://localhost:5173`. Open this URL in your browser.

## Tech Stack
- Frontend: React, Vite, Framer Motion, React Router, Monaco Editor
- Backend: Express, child_process (exec)
- Aesthetics: Custom CSS variables with a deep olive and maroon system, subtle animations.
