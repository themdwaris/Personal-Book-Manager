# 📚 Shelf — Personal Book Manager

A full-stack **MERN** application (with **Next.js** powering the frontend) that lets users sign up, log in, and manage their personal book collection — track what they want to read, are currently reading, or have completed.

Built to feel intuitive, elegant, and quietly powerful — no clutter, just clarity.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange?logo=jsonwebtokens)
![TailwindCSS](https://img.shields.io/badge/Styling-TailwindCSS-38BDF8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

### 🔐 Authentication
- Secure Sign up / Log in / Log out
- Passwords hashed with **bcrypt**
- **JWT** stored in an `HttpOnly` cookie (not accessible via client-side JS — safer against XSS)
- Protected routes via Next.js `middleware.js`
- Every API route independently re-verifies the JWT server-side

### 📖 Book Collection
- Add books with **title, author, tags, and reading status**
- Edit or delete any book
- Filter your collection by **tag**, **status**, or **search** (title/author)
- Reading statuses:
  - 📖 **Want to Read**
  - 📘 **Reading**
  - ✅ **Completed**

### 📊 Dashboard
- Total book count at a glance
- Breakdown by status (Want to Read / Reading / Completed)
- One-click status updates directly from each book card
- Clean, distraction-free layout — the data speaks for itself

### 🎨 UI/UX
- Dark, glassmorphism-inspired design with an indigo/cyan accent palette
- Smooth **Framer Motion** transitions (page load, modals, card animations)
- Responsive layout — works on mobile, tablet, and desktop
- Toast notifications for every action (success/error feedback)

---

## 🛠️ Tech Stack

| Layer      | Technology                                      |
|------------|--------------------------------------------------|
| Frontend   | Next.js 14 (App Router, JavaScript), React 18     |
| Styling    | Tailwind CSS, Framer Motion                       |
| Backend    | Next.js API Routes (Node.js runtime)              |
| Database   | MongoDB + Mongoose                                |
| Auth       | JWT (`jsonwebtoken`) + `HttpOnly` cookies         |
| Password Hashing | bcryptjs                                     |
| Notifications | react-hot-toast                               |
| Icons      | lucide-react                                      |

---

## 📁 Project Structure

```
shelf/
├── app/
│   ├── page.js                    # Landing page
│   ├── login/page.js              # Login page
│   ├── signup/page.js             # Signup page
│   ├── dashboard/page.js          # Protected dashboard (main app)
│   ├── layout.js                  # Root layout
│   ├── globals.css                # Global styles + Tailwind
│   └── api/
│       ├── auth/
│       │   ├── signup/route.js    # POST — create account
│       │   ├── login/route.js     # POST — authenticate
│       │   ├── logout/route.js    # POST — clear session
│       │   └── me/route.js        # GET  — current user
│       └── books/
│           ├── route.js           # GET (list + filter) / POST (create)
│           └── [id]/route.js      # PUT (update) / DELETE
├── components/
│   ├── Navbar.js
│   ├── StatsCard.js
│   ├── FilterBar.js
│   ├── BookCard.js
│   ├── BookModal.js               # Add/Edit form
│   ├── ConfirmDialog.js           # Delete confirmation
│   ├── AuthForm.js                # Shared login/signup form
│   └── ToastProvider.js
├── lib/
│   ├── db.js                      # Cached Mongoose connection
│   ├── auth.js                    # JWT sign/verify + cookie helpers
│   └── api.js                     # Client-side fetch wrapper
├── models/
│   ├── User.js
│   └── Book.js
├── middleware.js                  # Route protection
├── tailwind.config.js
├── .env.example
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/<your-username>/shelf-book-manager.git
cd shelf-book-manager

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
```

Edit `.env` with your values:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/book-manager
JWT_SECRET=your_long_random_secret_string
COOKIE_NAME=bm_token
```

```bash
# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 API Reference

| Method | Endpoint              | Description                        | Auth Required |
|--------|------------------------|-------------------------------------|:--------------:|
| POST   | `/api/auth/signup`    | Register a new user                | ❌ |
| POST   | `/api/auth/login`     | Log in and receive session cookie  | ❌ |
| POST   | `/api/auth/logout`    | Clear session cookie               | ✅ |
| GET    | `/api/auth/me`        | Get current logged-in user         | ✅ |
| GET    | `/api/books`          | List books (supports `?tag=` & `?status=` query params) | ✅ |
| POST   | `/api/books`          | Add a new book                     | ✅ |
| PUT    | `/api/books/:id`      | Update a book                      | ✅ |
| DELETE | `/api/books/:id`      | Delete a book                      | ✅ |

**Book Schema:**
```json
{
  "title": "String (required)",
  "author": "String (required)",
  "tags": ["String"],
  "status": "want-to-read | reading | completed",
  "user": "ObjectId (owner reference)"
}
```

---

## 🔒 Security Notes

- Passwords are never stored in plain text — hashed with bcrypt (10 salt rounds).
- JWT is stored in an `HttpOnly`, `SameSite=Lax` cookie — inaccessible to client-side JavaScript.
- `middleware.js` performs a lightweight cookie-presence check for route redirects (Edge runtime); **actual JWT signature verification happens inside every protected API route** (Node runtime), which is the real security boundary.
- Every book query is scoped to `user: <current user id>` — users can never read, edit, or delete another user's books.

---

## 🗺️ Roadmap Ideas (not implemented yet)

- [ ] Book cover image upload (Cloudinary)
- [ ] Pagination / infinite scroll for large collections
- [ ] Reading progress percentage
- [ ] Export collection as CSV/PDF
- [ ] Dark/light theme toggle

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙋 Author

Built by **Mohammad Waris** — full-stack developer.

If you find this project useful, consider giving it a ⭐ on GitHub!
