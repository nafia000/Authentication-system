# 🔐 Authentication System

A complete Authentication System built using React, React Router DOM, Context API, JSON Server, Axios, and Tailwind CSS.

## 🚀 Project Overview

This project provides a user authentication experience with registration, login, protected routes, profile management, and password recovery.

## ✨ Features

- User Registration with real-time form validation
- User Login and Logout
- Authentication using Context API
- Protected Routes using React Router DOM
- JSON Server REST API integration
- Axios for API requests
- Username availability checking
- Remember Me functionality
- Show/Hide Password
- Forgot Password with simulated email verification
- User Profile Dashboard
- Profile Picture Upload with Preview
- Dark Mode and Light Mode
- Toast Notifications
- Loading States
- Responsive UI using Tailwind CSS
- LocalStorage-based session persistence

## 🛠️ Technologies Used

- React.js
- JavaScript
- React Router DOM
- Context API
- Axios
- JSON Server
- Tailwind CSS
- HTML5
- CSS3

## 📁 Project Structure

```text
authentication-system/
│
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx
│   │
│   ├── contexts/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   └── ForgotPasswordPage.jsx
│   │
│   ├── services/
│   │   └── authApi.js
│   │
│   ├── utils/
│   │   └── validation.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── db.json
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd authentication-system
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start JSON Server

```bash
npm run server
```

JSON Server runs at:

http://localhost:5000

### 5. Start React Development Server

Open another terminal and run:

```bash
npm run dev
```

Open the application at:

http://localhost:5173

## 🔗 Application Routes

| Route | Description |
|---|---|
| `/` | Redirects to Login or Dashboard |
| `/login` | User Login |
| `/register` | User Registration |
| `/dashboard` | Protected User Dashboard |
| `/forgot-password` | Password Recovery |

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Register User |
| GET | `/users?email=` | Find User by Email |
| GET | `/users/:id` | Fetch User Profile |
| GET | `/users?username=` | Check Username |
| PATCH | `/users/:id` | Update User Profile |

## 🔒 Authentication Flow

1. Users register with their personal details.
2. Registered users can log in using their email and password.
3. The authenticated user's ID is stored in LocalStorage.
4. Protected routes prevent unauthenticated access.
5. User profile information is fetched from JSON Server.
6. Logout clears the stored user ID.

## 📌 Future Improvements

- Secure backend authentication
- Password hashing
- Real email verification
- JWT-based authentication
- Cloud-based profile image storage

## 👩‍💻 Author

Developed as a React Authentication System project.

## ⚠️ Note

This project uses JSON Server for learning and demonstration purposes. It is not intended for production use with real user credentials.
