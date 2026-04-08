# 📐 Project Structure Graph

> Maintained in git — update this file when architecture changes.

## High-Level Architecture

```mermaid
graph TB
    subgraph Client["📱 React Native App (Expo)"]
        App["App.tsx"]
        AuthCtx["AuthContext"]
        Nav{{"Navigation Router"}}
        FS["FormStack"]
        LS["LoggedStack"]
        Landing["Landing Screen"]
        Login["Login Screen"]
        SignUp["SignUp Screen"]
        Home["HomeScreen"]
        NoteItem["NoteItem"]
        Form["Form Component"]
        Input["Input Component"]
    end

    subgraph Server["🖥️ Node.js Backend (Express)"]
        API["server.js"]
        AuthMW["JWT Auth Middleware"]
        SignUpAPI["POST /signup"]
        LoginAPI["POST /login"]
        GetNotes["GET /notes"]
        PostNotes["POST /notes"]
        DelNotes["DELETE /notes/:id"]
    end

    subgraph Database["🗄️ PostgreSQL"]
        UsersTable["users table"]
        NotesTable["notes table"]
    end

    App --> AuthCtx
    App --> Nav
    AuthCtx -- "isAuthenticated?" --> Nav
    Nav -- "Not Logged In" --> FS
    Nav -- "Logged In" --> LS
    FS --> Landing
    FS --> Login
    FS --> SignUp
    LS --> Home
    Home --> NoteItem
    Login --> Form
    SignUp --> Form
    Form --> Input

    Login -- "POST /login" --> LoginAPI
    SignUp -- "POST /signup" --> SignUpAPI
    Home -- "GET /notes" --> GetNotes
    Home -- "POST /notes" --> PostNotes
    Home -- "DELETE /notes/:id" --> DelNotes

    AuthMW --> GetNotes
    AuthMW --> PostNotes
    AuthMW --> DelNotes

    SignUpAPI --> UsersTable
    LoginAPI --> UsersTable
    GetNotes --> NotesTable
    PostNotes --> NotesTable
    DelNotes --> NotesTable

    NotesTable -- "FK: userId" --> UsersTable

    style Client fill:#1a1a2e,stroke:#e94560,color:#eee
    style Server fill:#0f3460,stroke:#e94560,color:#eee
    style Database fill:#16213e,stroke:#e94560,color:#eee
```

## Directory Tree

```
mini_project/
├── backend/                        # Node.js + Express REST API
│   ├── .env                        # DB credentials & JWT secret
│   ├── database.sql                # PostgreSQL schema (users, notes)
│   ├── package.json                # Dependencies: express, pg, bcrypt, jwt
│   └── server.js                   # API routes + JWT middleware
│
├── sample_notes/
│   └── auth-firebase/              # React Native (Expo) mobile app
│       ├── App.tsx                  # Root: providers + auth gate
│       ├── app.json                # Expo config
│       ├── src/
│       │   ├── components/
│       │   │   ├── Form/           # Reusable auth form
│       │   │   ├── Input/          # Styled text input
│       │   │   └── NoteItem/       # Single note card
│       │   ├── context/
│       │   │   └── AuthContext/     # JWT token + auth state
│       │   ├── navigation/
│       │   │   ├── FormStack/      # Landing → Login / SignUp
│       │   │   └── LoggedStack/    # HomeScreen
│       │   ├── screens/
│       │   │   ├── HomeScreen/     # Notes CRUD dashboard
│       │   │   ├── Landing/        # Welcome / entry screen
│       │   │   ├── Login/          # Login form
│       │   │   └── SignUp/         # Registration form
│       │   └── utils/              # (future utilities)
│       └── ...config files
│
├── STRUCTURE.md                    # ← This file
└── .gitignore
```

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant App as React Native App
    participant Store as AsyncStorage
    participant API as Express Backend
    participant DB as PostgreSQL

    Note over User,DB: 🔐 Authentication Flow
    User->>App: Enter email + password
    App->>API: POST /signup or /login
    API->>DB: Query/Insert users table
    DB-->>API: User row
    API->>API: bcrypt verify + JWT sign
    API-->>App: { token, user }
    App->>Store: Save JWT token
    App->>App: AuthContext.authenticate(token)

    Note over User,DB: 📝 Notes CRUD Flow
    User->>App: View / Add / Delete notes
    App->>API: GET/POST/DELETE /notes (Bearer token)
    API->>API: JWT middleware verifies token
    API->>DB: Query notes table (by userId)
    DB-->>API: Notes data
    API-->>App: JSON response
    App->>App: Update state & re-render
```

## Database Schema

```mermaid
erDiagram
    USERS {
        SERIAL id PK
        VARCHAR email UK "NOT NULL"
        VARCHAR password "NOT NULL, bcrypt hash"
    }
    NOTES {
        SERIAL id PK
        VARCHAR title "NOT NULL"
        TEXT content
        INTEGER userId FK "→ users.id, CASCADE"
        BIGINT createdAt "NOT NULL, epoch ms"
    }
    USERS ||--o{ NOTES : "has many"
```

## Tech Stack

| Layer       | Technology                        | Purpose                  |
|-------------|-----------------------------------|--------------------------|
| Mobile App  | React Native + Expo               | Cross-platform UI        |
| Navigation  | React Navigation (Native Stack)   | Screen routing           |
| UI Library  | React Native Paper                | Material Design components |
| State       | React Context + AsyncStorage      | Auth token management    |
| HTTP Client | Axios                             | API requests             |
| Backend     | Node.js + Express                 | REST API server          |
| Auth        | bcrypt + jsonwebtoken (JWT)       | Password hashing + tokens |
| Database    | PostgreSQL                        | Persistent data storage  |

---

*Last updated: 2026-04-08*
