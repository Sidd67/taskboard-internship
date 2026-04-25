# TaskBoard 🚀

A full-stack task management web app with Kanban board, real user authentication, and MongoDB database.

## 🔗 Live Links
- Frontend: *[Add Vercel link after deployment]*
- Backend: *[Add Render link after deployment]*

## 🛠️ Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React (Vite) + Vanilla CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas (NoSQL) |
| Auth | JWT + bcryptjs |
| Deploy (FE) | Vercel |
| Deploy (BE) | Render |

## ✨ Features
- 🔐 User Authentication (Signup / Login / Logout)
- 🗂️ Kanban Board (To Do / In Progress / Done)
- ✅ Full Task CRUD (Create, Read, Update, Delete)
- 🔍 Search & filter tasks by priority
- 📊 Dashboard with live stats & progress bar
- 🏷️ Tags, due dates, and priority levels
- 🌙 Premium dark theme with animations
- 📱 Fully responsive (mobile + desktop)

## 🚀 Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free)

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/taskboard.git
cd taskboard
```

### 2. Setup Backend

```bash
cd server
npm install
cp .env.example .env
# Fill in your MONGO_URI and JWT_SECRET in .env
npm run dev
```

### 3. Setup Frontend

```bash
cd client
npm install
# .env.local already points to localhost:5000
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📦 Deployment

### Backend → Render.com
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo, select `server/` as root directory
4. Set environment variables:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = any long random string
   - `CLIENT_URL` = your Vercel frontend URL
5. Build command: `npm install`  
   Start command: `node index.js`

### Frontend → Vercel
1. Go to [vercel.com](https://vercel.com) → New Project
2. Connect GitHub repo, select `client/` as root directory
3. Set environment variable:
   - `VITE_API_URL` = `https://your-render-app.onrender.com/api`
4. Deploy!

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Get current user (protected) |

### Tasks (all protected — requires JWT)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all user tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## 📁 Project Structure

```
taskboard/
├── server/               # Express backend
│   ├── models/
│   │   ├── User.js       # User schema (bcrypt hashed pw)
│   │   └── Task.js       # Task schema
│   ├── routes/
│   │   ├── auth.js       # Signup / Login routes
│   │   └── tasks.js      # CRUD routes
│   ├── middleware/
│   │   └── auth.js       # JWT middleware
│   └── index.js          # Server entry point
└── client/               # React frontend
    └── src/
        ├── api/           # Axios instance
        ├── context/       # Auth context
        ├── pages/         # Login, Signup, Dashboard, Board
        └── components/    # Navbar, TaskCard, TaskModal, Toast
```

## 👤 Author
Built for Full Stack Developer Internship — Round 2 Assignment
