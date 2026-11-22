# CraveLoop

**Discover food. Catch the craving.**

CraveLoop is a food discovery platform where users can explore food through engaging short-form videos. Restaurants and food partners can register and share their food creations with the community.

## Features

- User registration and login
- Food Partner registration and login
- Secure password hashing
- JWT-based authentication
- HTTP-only authentication cookies
- Food video uploads
- Food discovery feed
- Protected routes
- Responsive React frontend

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer

## Project Structure

```text
CraveLoop/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── db/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

Configure your local backend environment variables before starting the server.

### 3. Start the backend

```bash
npm start
```

### 4. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

Configure your local frontend environment variables.

### 5. Start the frontend

```bash
npm run dev
```

## Project Status

Core frontend, backend authentication, food discovery and food video upload functionality have been implemented.

Further improvements and features are under development.

## Author

Developed as a full-stack web development project.