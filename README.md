# Shelf — Personal Book Manager

MERN + Next.js (App Router) full-stack app. Frontend, backend (API routes), auth — sab kuch is hi Next.js project ke andar hai.

## Stack

- **Frontend:** Next.js 14 (App Router, JavaScript) + Tailwind CSS + Framer Motion
- **Backend:** Next.js API Routes (Node.js runtime)
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT, httpOnly cookie mein store hota hai

## Setup (local pe chalane ke liye)

1. Dependencies install karo:
   ```bash
   npm install
   ```

2. `.env.example` ko `.env` (ya `.env.local`) mein copy karo aur values bharo:
   ```bash
   cp .env.example .env
   ```
   - `MONGODB_URI` — MongoDB Atlas ka connection string (ya local MongoDB: `mongodb://127.0.0.1:27017/book-manager`)
   - `JWT_SECRET` — koi bhi random lamba string

3. Dev server chalao:
   ```bash
   npm run dev
   ```

4. Browser mein kholo: `http://localhost:3000`

## Folder Structure

```
app/
  page.js                 -> Landing page
  login/page.js           -> Login page
  signup/page.js          -> Signup page
  dashboard/page.js       -> Protected dashboard (books, stats, filters)
  api/
    auth/signup/route.js  -> POST signup
    auth/login/route.js   -> POST login
    auth/logout/route.js  -> POST logout
    auth/me/route.js      -> GET current user
    books/route.js        -> GET (list+filter), POST (create)
    books/[id]/route.js   -> PUT (update), DELETE
lib/
  db.js                   -> Mongoose connection (cached)
  auth.js                 -> JWT sign/verify + cookie helpers
  api.js                  -> Client-side fetch wrapper
models/
  User.js                 -> User schema (bcrypt hashed password)
  Book.js                 -> Book schema (title, author, tags, status)
components/
  Navbar, StatsCard, FilterBar, BookCard, BookModal, ConfirmDialog, AuthForm
middleware.js             -> Protects /dashboard, redirects logged-in users away from /login & /signup
```

## Kaise kaam karta hai (short)

- Signup/Login pe backend JWT bana ke `HttpOnly` cookie mein set karta hai — isliye client-side JS token ko touch nahi kar sakta (XSS se safe).
- `middleware.js` sirf cookie ki presence check karta hai (Edge runtime ki limitation ki wajah se); real signature verification har protected API route ke andar (`getUserFromRequest`) hoti hai — yahi se asli security aati hai.
- Har Book document `user` field se owner ke saath linked hai, aur har query (`GET`, `PUT`, `DELETE`) `user: payload.id` filter lagati hai — matlab koi bhi doosre ki books nahi dekh/edit/delete kar sakta.
- Dashboard books ko client-side fetch karta hai, phir status/tag/search filters client-side hi apply hote hain (fast, no reload).

## Notes

- Node.js 18+ recommended.
- MongoDB Atlas free tier bhi chalega — bas IP whitelist mein `0.0.0.0/0` (dev ke liye) add karna.
