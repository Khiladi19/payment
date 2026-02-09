# 💳 Multiple Payment Information Management System

A full‑stack **Multiple Payment Information Management System** inspired by **TaskPlanet → Profile → Manage Payment UI**.
This project allows **users** to securely manage multiple payment methods and **admins** to view, search, and filter all users’ payment information.

---

## 🚀 Live Demo

* **Frontend (React):** *Add your Netlify / Vercel URL here*
* **Backend (Node.js + Express):** *Add your backend URL here*

---

## 🛠️ Tech Stack

### Frontend
- React Native CLI (Android)
- React Navigation
- Axios
- AsyncStorage

### Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT Authentication (Cookie‑based)
* bcrypt for password hashing

---

## ✨ Features

### 🔐 Authentication

* User Registration & Login
* Secure password hashing (bcrypt)
* JWT stored in **HTTP‑only cookies**
* Protected routes (User & Admin)

---

### 👤 User Panel (Mobile + Desktop)

Inspired by **TaskPlanet – Manage Payment UI**

* Add multiple payment methods
* View all saved payments in clean card layout
* Edit payment using modal
* Delete payment
* Fully mobile‑responsive

#### Supported Payment Types

* 🏦 Bank
* 📱 Paytm
* 🔗 UPI
* 🌍 PayPal
* 🪙 USDT

Each payment method stores **only relevant fields**.

---

## 🖼️ Screenshots

###  LoginScreen
![Login](./images/login.png)

###  Register Page
![AddPayment](./images/addPayment.png)

### 👤 Profile Page
![Profile](./images/profile.png)

---

## 📂 Project Structure

### Frontend

```
frontend/
 └── src/
     ├── services/
     │   └── api.js
     ├── components/
     │   └── Navbar.js
     ├── screens/
     │   ├── LoginScreen.js
     │   └── Register.jx
     │   └── PaymentListScreen.js
     │   └── Profile.js
     │   └── Register.jsx
     |
     │   
     ├── App.jsx
     
```

### Backend

```
backend/
 ├── controllers/
 │   ├── authController.js
 │   └── paymentController.js
 ├── models/
 │   ├── User.js
 │   └── Payment.js
 ├── routes/
 │   ├── authRoutes.js
 │   └── paymentRoutes.js
 ├── middleware/
 │   ├── authMiddleware.js
 │   └── adminMiddleware.js
 ├── app.js
 └── server.js
```

---

## 🔗 API Endpoints

### Auth Routes

* `POST /api/auth/register` – Register user
* `POST /api/auth/login` – Login user
* `GET /api/auth/profile` – Get logged‑in user
* `POST /api/auth/logout` – Logout user

### Payment Routes (User)

* `POST /api/payments` – Add payment
* `GET /api/payments` – Get my payments
* `PUT /api/payments/:id` – Update payment
* `DELETE /api/payments/:id` – Delete payment

### Admin Routes

* `GET /api/admin/payments` – View all users’ payments

---

## 🧠 Architecture Decisions

* **Cookie‑based JWT** for better security
* **Role‑based access control** (User / Admin)
* **Single ManagePayments page** for all payment logic
* **Reusable modal components** for Add & Edit
* **Mobile‑first UI** matching TaskPlanet style

---

## 📱 UI / UX Highlights

* Clean card‑based payment list
* Bottom‑sheet style modals (mobile feel)
* Minimal design
* Responsive on all screen sizes

---

## 🧪 How to Run Locally

### Backend

```
npm install
npm run dev
```

### Frontend

```
npm install
npx react-native run-android
```
## 👨‍💻 Author

**Abhishek Kumar**
Full‑Stack Developer (MERN)

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and feel free to fork or improve it 🚀
