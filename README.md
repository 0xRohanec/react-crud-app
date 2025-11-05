# 🧩 React CRUD Application

A simple and responsive **CRUD (Create, Read, Update, Delete)** web app built with **ReactJS**, **Axios**, **React Router v6**, and **JSON Server** for backend simulation.

---

## 🚀 Features

- ➕ Create a new user  
- 📋 View all users  
- ✏️ Edit user details  
- ❌ Delete user  
- 🎨 Clean UI with toast notifications  
- ⚡ Fast API calls using Axios  
- 💾 JSON Server used as mock backend

---

## 🧠 Tech Stack

| Frontend | Backend | Styling | Others |
|-----------|----------|----------|---------|
| ReactJS | JSON Server | CSS | React Hot Toast, Axios, React Icons |

---

## 🧰 Installation & Setup

Follow these steps to run the app locally 👇

### 1️⃣ Clone this repository

git clone https://github.com/0xRohanec/react-crud-app.git
cd react-crud-app
### 2️⃣ Install dependencies

npm install
### 3️⃣ Run the mock backend (JSON Server)

npx json-server --watch backend/data.json --port 4000
This runs a local REST API at: http://localhost:4000/student

### 4️⃣ Start the React app

npm run dev
Then open your browser at:
👉 http://localhost:5173/ (or whatever port Vite uses)

### 🧩 Project Structure

-src/
-├── App.jsx
-├── Layout.jsx
-├── CreateUser.jsx
-├── EditUser.jsx
-├── User.jsx
-├── NotFound.jsx
-├── Main.jsx
-├── App.css
### Backend:


-backend/
-└── data.json
🧪 Example JSON Data

-{
-  "student": [
-    {
-      "id": 1,
-      "fname": "Rohan Kumar",
-      "email": "rohan@gmail.com"
-    }
-  ]
-}
💬 Notes
Make sure axios requests in your components match the backend port (4000 by default).

You can modify routes or styling easily.

This app is beginner-friendly and easy to extend with authentication or database integration.# 🧩 React CRUD Application

A simple and responsive **CRUD (Create, Read, Update, Delete)** web app built with **ReactJS**, **Axios**, **React Router v6**, and **JSON Server** for backend simulation.

---