# Modern Educational Platform

A complete MERN stack application featuring a beautiful, modern UI using Tailwind CSS with glassmorphism and dark mode support.

## Project Structure
- **/backend**: Node.js, Express, MongoDB REST API.
- **/frontend**: React.js, Vite, Tailwind CSS.

## Features
- **Student Portal**: Register, login, view enrolled courses, check progress, and download certificates.
- **Admin Panel**: Manage users, upload courses and lessons, check platform statistics.
- **Premium UI**: Tailwind CSS styling tailored for modern EdTech (responsive, mobile-first, dark mode ready).

## Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally on `mongodb://127.0.0.1:27017` or Atlas URI)

### 1. Setup Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (runs on port 5000):
   ```bash
   npm start // or use node server.js
   ```

### 2. Setup Frontend
1. Open a separate terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Production
To build the frontend for production, run `npm run build` inside the `frontend` folder, and serve the `dist` folder.
