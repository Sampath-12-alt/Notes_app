# 📝 React Native Notes

A full-stack mobile notes application built with **React Native (Expo)** and a **Node.js/Express** backend. Users can sign up, log in, and manage personal notes — all secured with JWT authentication and backed by PostgreSQL.

---

## ✨ Features

- **User Authentication** — Secure sign-up and login with bcrypt password hashing and JWT tokens
- **Persistent Sessions** — Auth tokens stored in AsyncStorage for auto-login on app restart
- **Notes CRUD** — Create, view, and delete personal notes in real time
- **Per-User Data** — Each user only sees and manages their own notes
- **Material Design UI** — Built with React Native Paper for a clean, modern interface
- **Cross-Platform** — Runs on iOS, Android, and Web via Expo

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Mobile App** | React Native + Expo | Cross-platform UI |
| **Navigation** | React Navigation (Native Stack) | Screen routing |
| **UI Library** | React Native Paper | Material Design components |
| **Forms** | React Hook Form | Form validation & handling |
| **State** | React Context + AsyncStorage | Auth token management |
| **HTTP Client** | Axios | API requests |
| **Backend** | Node.js + Express | REST API server |
| **Auth** | bcrypt + jsonwebtoken | Password hashing + JWT tokens |
| **Database** | PostgreSQL | Persistent data storage |

---

## 📋 Prerequisites

Before getting started, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or later)
- [PostgreSQL](https://www.postgresql.org/download/) (v14 or later)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- A mobile device with [Expo Go](https://expo.dev/client) or an emulator (iOS Simulator / Android Emulator)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd mini_project
```

### 2. Set Up the Database

Start PostgreSQL and run the schema file:

```bash
psql -U postgres -f backend/database.sql
```

This creates the `auth_notes_db` database with `users` and `notes` tables.

### 3. Configure Environment Variables

Create or update `backend/.env` with your PostgreSQL credentials:

```env
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_NAME=auth_notes_db
DB_PORT=5432
JWT_SECRET=your_secret_key_here
```

> ⚠️ **Important:** Replace `JWT_SECRET` with a strong, random string in production.

### 4. Start the Backend

```bash
cd backend
npm install
node server.js
```

The API server will start on `http://localhost:3000`.

### 5. Start the Mobile App

```bash
cd sample_notes/auth-firebase
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or use the Camera app (iOS), or press `i` / `a` to launch in a simulator.

---

## 🔌 API Reference

All endpoints return JSON. Protected routes require an `Authorization: Bearer <token>` header.

### Authentication

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `POST` | `/signup` | `{ email, password }` | Register a new user |
| `POST` | `/login` | `{ email, password }` | Authenticate and receive JWT |

**Response (both):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "email": "user@example.com" }
}
```

### Notes (🔒 Requires Auth)

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `GET` | `/notes` | — | Fetch all notes for the logged-in user |
| `POST` | `/notes` | `{ title, content }` | Create a new note |
| `DELETE` | `/notes/:id` | — | Delete a note by ID |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   📱 React Native (Expo)                    │
│                                                             │
│  ┌───────────┐   ┌──────────────┐   ┌───────────────────┐  │
│  │  Landing   │   │    Login     │   │     Sign Up       │  │
│  │  Screen    │   │    Screen    │   │     Screen        │  │
│  └───────────┘   └──────┬───────┘   └────────┬──────────┘  │
│                         │                     │             │
│              ┌──────────▼─────────────────────▼──────────┐  │
│              │         AuthContext (JWT Token)            │  │
│              └──────────────────┬─────────────────────────┘  │
│                                 │                            │
│              ┌──────────────────▼─────────────────────────┐  │
│              │         HomeScreen (Notes CRUD)            │  │
│              └────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────┘
                             │  Axios (HTTP + JWT)
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                  🖥️ Express Backend                         │
│                                                             │
│  ┌────────────────┐   ┌──────────────────────────────────┐  │
│  │  Auth Routes   │   │  Notes Routes (JWT Protected)    │  │
│  │  POST /signup  │   │  GET    /notes                   │  │
│  │  POST /login   │   │  POST   /notes                   │  │
│  │                │   │  DELETE /notes/:id                │  │
│  └────────┬───────┘   └──────────────┬───────────────────┘  │
└───────────┼──────────────────────────┼──────────────────────┘
            │                          │
            ▼                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    🗄️ PostgreSQL                            │
│                                                             │
│   ┌──────────────┐          ┌────────────────────────┐      │
│   │    users     │ 1 ──── * │        notes           │      │
│   │──────────────│          │────────────────────────│      │
│   │ id (PK)      │          │ id (PK)                │      │
│   │ email (UQ)   │          │ title                  │      │
│   │ password     │          │ content                │      │
│   └──────────────┘          │ userId (FK → users.id) │      │
│                             │ createdAt              │      │
│                             └────────────────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## 📂 Project Structure

```
mini_project/
├── backend/                          # Node.js + Express REST API
│   ├── .env                          # DB credentials & JWT secret
│   ├── database.sql                  # PostgreSQL schema (users, notes)
│   ├── package.json                  # Backend dependencies
│   └── server.js                     # API routes + JWT middleware
│
├── sample_notes/
│   └── auth-firebase/                # React Native (Expo) mobile app
│       ├── App.tsx                    # Root: providers + auth gate
│       ├── app.json                   # Expo configuration
│       ├── src/
│       │   ├── components/
│       │   │   ├── Form/             # Reusable auth form (react-hook-form)
│       │   │   ├── Input/            # Styled text input component
│       │   │   └── NoteItem/         # Individual note card with delete
│       │   ├── context/
│       │   │   └── AuthContext/       # JWT token + auth state provider
│       │   ├── navigation/
│       │   │   ├── FormStack/        # Unauthenticated: Landing → Login / SignUp
│       │   │   └── LoggedStack/      # Authenticated: HomeScreen
│       │   ├── screens/
│       │   │   ├── HomeScreen/       # Notes CRUD dashboard
│       │   │   ├── Landing/          # Welcome / entry screen
│       │   │   ├── Login/            # Login form
│       │   │   └── SignUp/           # Registration form
│       │   └── utils/                # Utility functions
│       └── ...config files
│
├── STRUCTURE.md                      # Architecture diagram (Mermaid)
└── .gitignore
```

---

## 🔒 How Authentication Works

1. **Sign Up** — User submits email & password → backend hashes the password with bcrypt → stores in PostgreSQL → returns a JWT token
2. **Login** — User submits credentials → backend verifies with bcrypt → returns a JWT token
3. **Token Storage** — The app saves the JWT in AsyncStorage for persistent login
4. **Protected Routes** — Every notes API call includes the token in the `Authorization` header, verified by the server middleware
5. **Auto-Login** — On app launch, the stored token is retrieved and the user is automatically authenticated

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).