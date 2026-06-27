# 🎓 Student Management System

A full-stack Student Management System built with **Node.js**, **PostgreSQL**, and **React.js**.

---

## 📸 Features

- **Student CRUD** — Create, view, edit, and delete students
- **Marks Management** — Add/delete marks per subject for each student
- **Pagination** — Server-side pagination with `page` and `limit` query params
- **Search** — Real-time search across name, email, and class
- **Responsive UI** — Clean Tailwind CSS interface, works on mobile and desktop
- **Validation** — Both frontend and backend input validation

---

## 🛠 Tech Stack

| Layer    | Technology                                      |
|----------|-------------------------------------------------|
| Frontend | React 18, Vite, Tailwind CSS, Axios, React Router |
| Backend  | Node.js, Express.js, express-validator          |
| Database | PostgreSQL                                      |

---

## 🏗 Architecture

```
student-management/
├── backend/
│   ├── migrations/
│   │   └── 001_schema.sql       # DB schema + seed data
│   └── src/
│       ├── db/pool.js           # pg connection pool
│       ├── controllers/
│       │   ├── studentController.js
│       │   └── markController.js
│       ├── middleware/
│       │   └── validators.js    # express-validator rules
│       ├── routes/index.js      # all API routes
│       └── index.js             # Express app entry
│
└── frontend/
    └── src/
        ├── api/index.js         # Axios client + API calls
        ├── components/
        │   ├── ui.jsx           # Spinner, Modal, Pagination, Alert, ConfirmDialog
        │   ├── Navbar.jsx
        │   ├── StudentForm.jsx  # Add / Edit student form
        │   └── MarkForm.jsx     # Add mark form
        ├── pages/
        │   ├── StudentsPage.jsx      # List + search + pagination
        │   └── StudentDetailPage.jsx # Student profile + marks
        └── App.jsx              # Routes
```

### Database Schema Design

Three normalized tables following **3NF**:

```
students          marks                  subjects
─────────         ──────────────         ────────
id (PK)           id (PK)                id (PK)
first_name        student_id (FK)  ──→   name (UNIQUE)
last_name         subject_id (FK)  ──→   created_at
email (UNIQUE)    score
phone             max_score
dob               exam_date
class             created_at
created_at        updated_at
updated_at
```

**Why this design?**
- `subjects` is separated to avoid repeating subject names in every mark row (2NF → 3NF)
- `UNIQUE(student_id, subject_id, exam_date)` prevents duplicate marks for the same exam
- Cascade delete: deleting a student also removes all their marks
- Auto-updated `updated_at` timestamps via PostgreSQL triggers
- Email format validated at the DB constraint level as a secondary guard

---

## ⚙️ Setup Instructions

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd student-management
```

### 2. Database Setup

```bash
# Create the database
psql -U postgres -c "CREATE DATABASE student_management;"

# Run migrations (creates tables + seeds subjects)
psql -U postgres -d student_management -f backend/migrations/001_schema.sql
```

### 3. Backend Setup

```bash
cd backend
npm install

# Copy and edit environment variables
cp .env.example .env
# Edit .env: set DATABASE_URL to your PostgreSQL connection string

npm run dev    # starts on http://localhost:5000
```

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev    # starts on http://localhost:5173
```

The Vite dev server proxies `/api` to the backend, so no CORS issues during development.

---

## 📡 API Reference

### Students

| Method | Endpoint             | Description                        |
|--------|----------------------|------------------------------------|
| GET    | `/api/students`      | List students (paginated + search) |
| GET    | `/api/students/:id`  | Get student with marks             |
| POST   | `/api/students`      | Create student                     |
| PUT    | `/api/students/:id`  | Update student                     |
| DELETE | `/api/students/:id`  | Delete student (cascades marks)    |

**Pagination query params:**
```
GET /api/students?page=1&limit=10&search=john
```

**Response envelope:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "total": 42,
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### Marks

| Method | Endpoint                     | Description           |
|--------|------------------------------|-----------------------|
| GET    | `/api/subjects`              | List all subjects     |
| POST   | `/api/students/:id/marks`    | Add mark to student   |
| PUT    | `/api/marks/:markId`         | Update a mark         |
| DELETE | `/api/marks/:markId`         | Delete a mark         |

---

## 💡 Assumptions Made

1. **Authentication** — Not implemented; out of scope for this assignment
2. **Subjects** — Pre-seeded (Mathematics, Science, etc.); not user-managed
3. **One mark per subject per exam date** — Enforced by unique constraint; to re-attempt, a new exam date must be used
4. **Scores** — Stored as numeric (e.g. 85.5 out of 100). `max_score` allows custom scales
5. **Search** — Case-insensitive ILIKE on first_name, last_name, email, class fields
6. **Soft deletes** — Not implemented; deletes are permanent with cascade

---

## 🚀 Scalability Considerations

- Connection pooling via `pg.Pool` (handles concurrent requests efficiently)
- Indexed `marks.student_id` and `marks.subject_id` for fast JOINs
- Pagination prevents unbounded data fetches
- Separate subjects table allows adding metadata (credits, department) later
- Environment-based configuration for easy deployment to staging/production
