# CineScout

INFR3120 – Web and Scripting Programming, Project Part 2 (Final Release)

CineScout is a movie and series discovery site. Users can register and log in, add titles to a shared catalogue, browse them by genre, platform and rating, and edit or delete titles when logged in.

## Live Site
https://cinescout-4ps6.onrender.com/

## GitHub Repository
https://github.com/mahdeyhussain/INFR3120-FALL-26-PROJECT

## Built With
- Node.js + Express (generated with `express-generator --view=ejs`)
- EJS templating with partials
- MongoDB Atlas + Mongoose
- express-session with sessions stored in MongoDB
- Bootstrap 5 + Font Awesome (CDN)
- Render (cloud hosting)

## How to Run Locally
1. Clone the repo and run `npm install`
2. Create a `.env` file in the root (see `.env.example`) containing `MONGO_URI` and `SESSION_SECRET`
3. Run `npm start` and open http://localhost:3000

Note: real secrets are never committed to GitHub. They are stored in a local `.env` file (ignored by `.gitignore`) and as environment variables on Render.

## Deployment
- **Database:** MongoDB Atlas (cluster on AWS N. Virginia). Collections: `titles` (movies), `users` (registered accounts) and `sessions` (login sessions, so users stay logged in even if the server restarts). Network access allows Render's servers to connect.
- **Backend + Frontend:** Render web service (Node). Build: `npm install`, Start: `npm start`. Express serves both the server routes and the EJS views and static files from `public/`.
- **Environment variables (set on Render and in a local `.env`, never on GitHub):** `MONGO_URI`, `SESSION_SECRET`. See `.env.example`.
- **Auto-deploy:** every push to `main` redeploys automatically.
- **Live site:** https://cinescout-4ps6.onrender.com/

## Project Structure
- `bin/www` – server startup (uses process.env.PORT for Render)
- `app.js` – Express setup, MongoDB connection, sessions, routes
- `models/title.js` – Mongoose schema for movies/series
- `models/user.js` – Mongoose schema for user accounts
- `routes/index.js` – home page, Add Movie, Edit and Delete routes
- `routes/users.js` – Register, Login and Logout routes
- `views/index.ejs` – landing page (hero button + titles table)
- `views/addMovie.ejs` – Add Movie form
- `views/login.ejs` – Login page
- `views/register.ejs` – Register page
- `views/partials/header.ejs` – head section, Bootstrap/Font Awesome, navbar with Login/Logout
- `views/partials/footer.ejs` – footer and Bootstrap JS
- `views/partials/titleTable.ejs` – table of all titles with Edit/Delete actions
- `public/assets/logo.jpg` – original CineScout team logo
- `public/stylesheets/style.css` – custom styles
- `.env.example` – required environment variables (placeholder values only)

---

## Member Contributions and Code Documentation

### Mahdey Hussain – Setup, Cloud Database and Deployment

**Project setup (Part 1)**
- Created the public GitHub repository and added group members as collaborators
- Generated the project with `express-generator --view=ejs`
- Added `.gitignore` so `node_modules`, `.env` and zip files are never uploaded

**Cloud database (MongoDB Atlas)**
- Set up the Atlas cluster, the `cinescout` database and network access for Render
- `require('dotenv').config()` loads secrets from `.env`, keeping them off GitHub
- `mongoose.connect(process.env.MONGO_URI)` in `app.js` connects to Atlas and logs "MongoDB connected"
- Database stores the `titles`, `users` and `sessions` collections

**Title model and table (Part 1)**
- `models/title.js`: Mongoose schema with `title`, `type`, `genre`, `platform`, `year`, `rating`, `description`
- `routes/index.js` (`GET /`): `await Title.find({})` loads every title and renders `index.ejs`
- `views/partials/titleTable.ejs`: loops through titles with `forEach` to build one Bootstrap table row per title

**Deployment (Render)**
- Deployed as a Node web service (build: `npm install`, start: `npm start`)
- Configured `MONGO_URI` and `SESSION_SECRET` as Render environment variables (generated a strong random session secret)
- Added `.env.example` and the `engines` setting in `package.json` for the Node version
- Render redeploys automatically on every push to `main`

**Documentation and integration**
- Wrote this README and the project documents
- Reviewed and merged pull requests and resolved merge conflicts between branches
- Tested the deployed site end to end (register, login, logout, add, edit, delete)

**Presentation**
- Compiled and recorded part of the group video

---

### Omair Ahmad – UI, Navigation and Logo

**Logo (`public/assets/logo.jpg`)**
- Designed the original CineScout team logo (magnifying glass with a film reel), used in the navbar and footer

**Navigation (`views/partials/header.ejs`)**
- Bootstrap navbar with the CineScout logo and site name
- Shows only the **Login** link when the user is logged out, and only the **Logout** button when logged in
- Logout is a form button that sends a POST request to `/users/logout`

**Layout and styling**
- `views/partials/footer.ejs`: footer with logo and copyright (year generated with `new Date().getFullYear()`)
- `views/index.ejs`: landing page built from header, main content and footer partials
- `public/stylesheets/style.css`: colours, fonts and spacing for a clean, consistent design

---

### Ahmad Ubaid – Add Movie, Authentication and Protected Edit/Delete

**Add Movie (Part 1)**
- "Add Movie" hero button on the landing page linking to `/movies/add`
- `GET /movies/add` renders `views/addMovie.ejs`; `POST /movies/add` saves the new title to MongoDB and redirects home

**Login and Register (`routes/users.js`, `models/user.js`)**
- `views/register.ejs` and `views/login.ejs` forms post to `/users/register` and `/users/login`
- New accounts are saved to the `users` collection in MongoDB Atlas
- Uses `express-session` (secured with `SESSION_SECRET`) to keep the user logged in, with sessions stored in MongoDB
- `POST /users/logout` destroys the session, clears the cookie and redirects to the login page

**Protected Edit and Delete**
- Added an Actions column with Edit and Delete buttons in `views/partials/titleTable.ejs`
- Edit and Delete routes require the user to be logged in; logged-out users are redirected to the login page

**Presentation**
- Created the slide deck and recorded part of the group video

---

## Sources
- Project structure generated with express-generator
- Mongoose schema and connection pattern based on INFR3120 lecture slides (MongoDB)
- Bootstrap 5: https://getbootstrap.com (jsDelivr CDN)
- Font Awesome: https://fontawesome.com (cdnjs CDN)
- express-session: https://www.npmjs.com/package/express-session
- AI assistance was used for setup guidance and troubleshooting (MongoDB connection, merge conflicts, deployment)