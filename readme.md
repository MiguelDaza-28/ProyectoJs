📝 Modern To-Do List – Bento Style


📌 Project Overview

This is a modern, minimalist To-Do List application built with a focus on clean UI and smooth user experience. The project uses a "Bento Box" design and allows users to manage their daily tasks efficiently by interacting with a local REST API.
The goal was to practice asynchronous JavaScript and CRUD operations while maintaining a high standard of responsive design using utility-first CSS.


🎯 What Was Achieved

Full CRUD Functionality: Users can Create, Read, Update (toggle completion), and Delete tasks.
REST API Integration: All data is persisted in a local database using JSON Server.
Bento UI Design: Implemented a modern layout with rounded corners, pastel colors, and soft shadows.
Dynamic Filtering: Real-time filtering to display "All", "Pending", or "Completed" tasks without page reloads.
Optimized UX: Integrated form handling with preventDefault() to enable seamless task addition via the "Enter" key.


🧱 Project Structure

text
├── db.json                # Local Database (JSON Server)
├── index.html             # Main semantic structure
├── package.json           # Dependencies and scripts
├── src
│   ├── main.js            # Main application logic & API calls
│   └── style.css          # Tailwind CSS injections
├── tailwind.config.js     # Tailwind customization
└── vite.config.js         # Development server configuration


🧩 HTML Features

The index.html follows a semantic structure for better accessibility:
Navigation Header: Centered title and intuitive filter menu using semantic <nav>.
Interactive Form: A specialized <form> for task input that handles submission events globally.
Dynamic Container: A dedicated #TasksList section where JavaScript injects tasks dynamically based on the current state.


🎨 Styling & Design

The visual identity was built using Tailwind CSS:
Glassmorphism Lite: Use of semi-transparent backgrounds (bg-white/40) to create depth.
Color Coding: Meaningful pastel palette (Rose for tasks, Amber for pending, Emerald for success).
Responsive Grid: A layout that adapts from a single centered column on mobile to a professional dashboard view on larger screens.
Hover States: Interactive feedback on buttons and checkboxes to improve clickability perception.


⚙️ JavaScript Logic

The main.js file manages the application state and server communication:
Async/Await: Used for all fetch requests to ensure a non-blocking UI.
PATCH Updates: Specifically used to toggle task status, minimizing data transfer.
Event Delegation: Efficient handling of user interactions (clicks and form submissions).
Global Handlers: Task deletion and status toggling exposed to the window for dynamic HTML compatibility.


🚀 How to Run:

Clone the repository to your local machine.
Install dependencies:
bash
npm install
Start the JSON Server (in a separate terminal):
bash
npx json-server --watch db.json --port 3000
Run the development server:
bash
npm run dev
Open the provided URL in your browser