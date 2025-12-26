# PocketExpense+ 💰

**PocketExpense+** is a smart expense tracking application designed to help users manage their finances effectively. Unlike traditional trackers, it works **offline-first** and provides **visual insights** into spending habits.

## 📌 Problem Statement
Most expense trackers require a constant internet connection and only store raw numbers. PocketExpense+ analyzes spending patterns to help users understand where their money goes, even when they are offline.

## 🚀 Key Features

### 📱 Mobile App (Frontend)
*   **Offline Support**: Add expenses without internet. Data syncs automatically when online.
*   **Spending Insights**: Visual monthly breakdown of expenses by category (Food, Transport, etc.).
*   **Secure Auth**: User registration and login with JWT authentication.
*   **Dashboard**: View recent expenses with sync status indicators.

### 🗄 Backend (API)
*   **RESTful API**: Built with Node.js and Express.
*   **MongoDB Aggregation**: Server-side calculation of spending stats.
*   **Authentication**: Secure password hashing (Bcrypt) and JWT protection.
*   **Sync Endpoint**: Dedicated route to handle batch uploads from offline devices.

## 🛠 Tech Stack

| Component | Technologies |
|-----------|--------------|
| **Frontend** | React Native (Expo), Redux Toolkit, React Navigation, React Native Paper |
| **Backend** | Node.js, Express.js, MongoDB (Mongoose) |
| **Auth** | JSON Web Tokens (JWT), BcryptJS |
| **Storage** | AsyncStorage (Offline Data), MongoDB (Cloud Data) |

## 📂 Project Structure

```
PocketExpense/
├── backend/                # Node.js + Express API
│   ├── config/            # Database connection
│   ├── middleware/        # Auth middleware
│   ├── models/            # Mongoose models (User, Expense)
│   ├── routes/            # API routes
│   ├── .env.example       # Example environment variables
│   └── server.js          # Entry point
│
└── frontend/               # React Native Expo App
    ├── src/
    │   ├── navigation/    # Stack & Tab Navigators
    │   ├── screens/       # App screens (Home, Add, Insights, Login)
    │   ├── services/      # Axios API configuration
    │   └── store/         # Redux slices (Auth, Expenses)
    └── App.js             # Main component
```

## ⚙️ Setup & Installation

### 1. Prerequisites
*   Node.js & npm installed
*   MongoDB installed and running locally on port `27017`.
*   Expo Go app installed on your iPhone/Android.

### 2. Backend Setup
1.  Navigate to the backend folder:
    ```bash
    cd PocketExpense/backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure Environment:
    *   Create a `.env` file in the `backend` folder.
    *   You can copy the example:
        ```bash
        cp .env.example .env
        ```
    *   Ensure `MONGO_URI` matches your local MongoDB instance.
4.  Start the server:
    ```bash
    npm run dev
    ```
    *   *The server should be running on port 5000.*

### 3. Frontend Setup
1.  Navigate to the frontend folder:
    ```bash
    cd PocketExpense/frontend
    ```
2.  Install dependencies:
    ```bash
    npx expo install
    ```
3.  **Update API configuration**:
    *   Open `src/services/api.js`.
    *   Find the `API_URL` constant.
    *   **Crucial Step**: You must replace the IP address with your computer's local IPv4 address (e.g., `192.168.1.5`).
    *   *Do not use localhost* if testing on a physical device.
4.  Start the app:
    ```bash
    npx expo start
    ```
5.  Scan the QR code with Expo Go.

## 📡 API Documentation

### Auth
*   `POST /api/auth/register` - Create new account
*   `POST /api/auth/login` - Login and get token

### Expenses
*   `GET /api/expenses` - Get all user expenses
*   `POST /api/expenses` - Add a new expense
*   `DELETE /api/expenses/:id` - Delete an expense
*   `POST /api/expenses/sync` - Sync offline expenses to server
*   `GET /api/expenses/insights` - Get category-wise spending totals

---
