# School-Equipment-Lending-Portal

## 📘 Overview

A full-stack web application to manage borrowing and returning of school equipment like lab materials, sports kits, and instruments.
This version is **manually developed (without AI assistance)** using the **MERN stack**.

---

## ⚙️ Tech Stack

* **Frontend:** React
* **Backend:** Node.js (Express)
* **Database:** MongoDB
* **API Testing:** Postman

---

## 🚀 Features

* User authentication (student, staff, admin)
* Role-based access control
* Add/edit/delete equipment (admin only)
* Borrow and return equipment
* Prevent overlapping bookings
* Dashboard with search and filter

---

## 🏗️ Setup

```bash
# Backend
cd backend
npm install
npm start

# Frontend
cd frontend
npm install
npm start
```

Backend runs on `http://localhost:5000`
Frontend runs on `http://localhost:3000`

---

## 🔗 API Endpoints

* `POST /api/auth/login` – User login
* `POST /api/auth/register` – Register user
* `GET /api/equipment` – List all equipment
* `POST /api/borrow` – Request to borrow
* `PUT /api/borrow/:id/return` – Return item

---

## 🗃️ Database Models

**User:** name, email, password, role
**Equipment:** name, category, quantity, available
**BorrowRequest:** userId, equipmentId, status, dates

---

## 🧠 Notes

* Admins manage equipment and approvals.
* Students/staff can raise borrow requests.
* All CRUD operations tested via Postman.
