# 📓 UniNotes - A Full-Stack MERN Note-Sharing Platform

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

This repository contains the complete full-stack MERN application for UniNotes, a note-sharing platform for students. It includes both the React frontend and the Node.js/Express backend in a single "monorepo" structure.

---

## 🌐 Live Demo

* **Frontend (Netlify):** **[https://YOUR-NETLIFY-URL.netlify.app/](https://gilded-swan-1113c3.netlify.app/)**
* **Backend (Render):** **[https://YOUR-RENDER-URL.onrender.com/](https://uninotes-backend.onrender.com/)**

---

## ✅ Core Features

* **Secure User Authentication:** Full sign-up and login system using **JWT (JSON Web Tokens)** and password hashing with **bcrypt.js**.
* **Protected Routes:** A secure dashboard and API endpoints accessible only to authenticated users, thanks to custom Express middleware.
* **Full CRUD Functionality:** Authenticated users can **C**reate, **R**ead, and **D**elete their own notes.
* **Dynamic Frontend:** A responsive and fast UI built with **React** and **Vite**, featuring global state management via the **Context API**.
* **Public Note Feed:** A homepage that fetches and displays all user-submitted notes for the community.
* **RESTful Backend API:** A clean, well-structured API built with **Express.js** and **Mongoose** for all data operations.

---

## 🛠️ Tech Stack

| Area | Technology |
| :--- | :--- |
| **Frontend** | React.js, React Router, Context API, Vite, Axios |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt.js |
| **Deployment** | Netlify (Frontend), Render (Backend) |

---

## 🏁 Getting Started (Local Setup)

This project is a monorepo containing two separate projects: `uninotes-frontend` and `uninotes-backend`. You will need to run them in **two separate terminals**.

### Backend Setup

```bash
# 1. Go into the backend folder
cd uninotes-backend

# 2. Install dependencies
npm install

# 3. Create a .env file and add your variables
touch .env