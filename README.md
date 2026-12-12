# QPGen: Question Paper Generator

A web app for colleges to keep a question bank, build question papers (SEE, tests, quizzes) and export them.

- **Frontend:** React + Vite (folder: project root, `src/`)
- **Backend:** Node.js + Express API (folder: `server/`)
- **Database:** MongoDB (MongoDB Atlas in the cloud, or MongoDB installed on your computer)

This guide takes a brand-new Windows computer all the way to the app running in your browser.

---

## Contents

1. [Install the software](#1-install-the-software)
2. [Get the project code](#2-get-the-project-code)
3. [Set up the database](#3-set-up-the-database)
4. [Create the `server/.env` file](#4-create-the-serverenv-file)
5. [Install the packages (`node_modules`)](#5-install-the-packages-node_modules)
6. [Check the database and load sample data](#6-check-the-database-and-load-sample-data)
7. [Run the app in VS Code](#7-run-the-app-in-vs-code)
8. [Log in](#8-log-in)
9. [Put it online with Vercel](#9-put-it-online-with-vercel)
10. [Problems and fixes](#10-problems-and-fixes)
11. [Command cheat sheet](#11-command-cheat-sheet)

---

## 1. Install the software

Install these once. Keep the default options unless written otherwise.

| Software | Why | Download |
|---|---|---|
| **Node.js** (LTS, version 20 or newer) | Runs the app and installs packages (`npm`) | https://nodejs.org |
| **Git** | Downloads the code from GitHub | https://git-scm.com/download/win |
| **VS Code** | Code editor with a built-in terminal | https://code.visualstudio.com |
| **MongoDB Community Server** *(optional)* | Only if you want the database on your own computer instead of Atlas | https://www.mongodb.com/try/download/community |
| **MongoDB Compass** *(optional)* | A window to look at the data in the database | https://www.mongodb.com/try/download/compass |

When installing **MongoDB Community Server**, keep **"Install MongoD as a Service"** ticked so it starts automatically with Windows.

### Check everything installed

Close and reopen any terminal after installing, then run:

```powershell
node -v
npm -v
git --version
```

You should see version numbers (for example `v22.19.0`, `10.9.3`, `git version 2.x`). If a command is "not recognized", restart the computer and try again.

---

## 2. Get the project code

**Option A: with Git (recommended)**

```powershell
cd C:\
git clone https://github.com/ravikumarkp4566/Qn_paper_genertaor.git
cd Qn_paper_genertaor
```

**Option B: from a ZIP**

Unzip `Qn_paper_genertaor.zip` somewhere, for example `C:\Qn_paper_genertaor`.

Then open it in VS Code: **File → Open Folder…** → choose the `Qn_paper_genertaor` folder.

### What's in the folder

```
Qn_paper_genertaor/
├── src/            ← frontend (React pages and components)
├── public/         ← images such as the college logo
├── server/         ← backend (Express API)
│   ├── src/        ← API code (routes, models, login)
│   ├── seed/       ← sample data and the seed script
│   └── .env        ← YOUR secrets (you create this, step 4)
├── api/            ← Vercel's entry point for the API
├── vercel.json     ← Vercel settings
└── package.json    ← frontend packages and scripts
```

---

## 3. Set up the database

Choose **one** option.

### Option A: MongoDB Atlas (cloud). Use this to share the same data on every computer

1. Go to https://cloud.mongodb.com and sign in.
2. Create a **Free (M0)** cluster if you don't have one.
3. **Database Users** (left menu, under *Database Access*): add a user with a username and password. Role: **Atlas admin** or **Read and write to any database**.
   Use a password with only letters and numbers to avoid problems.
4. **IP Access List** (left menu, under *Network Access*): **+ Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`) → **Confirm**. Wait until it says **Active**.
5. Go to your cluster → **Connect** → **Drivers** → copy the connection string. It looks like:

   ```
   mongodb+srv://USERNAME:<db_password>@cluster0.xxxxx.mongodb.net/
   ```

6. Change it like this:
   - Replace `<db_password>` with the real password (no `<` `>`).
   - Add `qpgen?retryWrites=true&w=majority` after `.net/`.

   Final string:

   ```
   mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/qpgen?retryWrites=true&w=majority
   ```

### Option B: MongoDB on this computer. Works offline, but the data stays on this computer only

After installing MongoDB Community Server (step 1), your string is simply:

```
mongodb://127.0.0.1:27017/qpgen
```

---

## 4. Create the `server/.env` file

This file holds your database string and a secret. It is **never** uploaded to GitHub (git ignores it).

1. In VS Code, open the `server` folder.
2. Right-click `.env.example` → **Copy**, then **Paste**, and rename the copy to **`.env`**.
3. Fill it in:

   ```
   MONGODB_URI=your-connection-string-from-step-3
   JWT_SECRET=any-long-random-text-here
   PORT=5050
   CLIENT_ORIGIN=http://localhost:5173
   ```

   - `MONGODB_URI`: paste right after `=`, no quotes, no spaces.
   - `JWT_SECRET`: any long random text. To generate one:

     ```powershell
     node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
     ```

4. Save with **Ctrl + S**.

> Never share or upload `.env`. It contains your database password.

---

## 5. Install the packages (`node_modules`)

`node_modules` is the folder of libraries the app needs (React, Vite, Express, Mongoose…). It is not in GitHub or the ZIP because it is very large. `npm install` downloads it.

Open the VS Code terminal with **Ctrl + `** (the key under Esc). Make sure it is in the main project folder, then run:

```powershell
npm install
```

```powershell
cd server
npm install
cd ..
```

This needs internet and takes 1–3 minutes each. Afterwards you'll see a `node_modules` folder in **both** the main folder and `server`.

---

## 6. Check the database and load sample data

From the `server` folder:

```powershell
cd server
npm run check-db
```

You should see:

```
Connected. Database "qpgen" has N collection(s).
```

**First time only (empty database):** load the sample data. This adds colleges, two demo logins, the Data Structures subject with 85 questions, a sample paper and default settings:

```powershell
npm run seed
```

- It is safe to run again; it updates instead of duplicating.
- `npm run seed:reset` **empties** those collections first. Use it only if you want to start fresh.
- If your Atlas database already has your data, you can skip seeding.

```powershell
cd ..
```

---

## 7. Run the app in VS Code

You need **two terminals** running at the same time. In the VS Code terminal panel, click **+** to open a second one.

**Terminal 1: backend (API)**

```powershell
cd server
npm run dev
```

Wait for:

```
MongoDB connected: database "qpgen"
QPGen API on http://localhost:5050/api
```

**Terminal 2: frontend (website)**, from the main project folder:

```powershell
npm run dev
```

It prints a link like `http://localhost:5173`. **Ctrl + click** it to open the app in your browser.

The frontend automatically forwards every `/api` request to the backend on port 5050, so keep **both** terminals running.

To stop either one: click in its terminal and press **Ctrl + C**.

---

## 8. Log in

If you ran `npm run seed`, these demo accounts exist (also shown on the login page):

| Role | Email | Password |
|---|---|---|
| Faculty | `faculty@qpgen.io` | `Faculty@123` |
| Platform admin | `admin@qpgen.io` | `Admin@123` |

If you connected to an existing Atlas database, log in with the accounts already saved there.

---

## 9. Put it online with Vercel

The project is ready for Vercel: the website is served as static files and the API runs as a serverless function (`api/index.js`). Both use the same domain, so `/api` just works.

1. Push your code to GitHub (Vercel deploys from there).
2. Go to https://vercel.com and **log in with GitHub**.
3. **Add New… → Project** → find **Qn_paper_genertaor** → **Import**.
   (Not listed? Click **Adjust GitHub App Permissions** and allow the repo.)
4. Leave the build settings as they are. `vercel.json` sets them (Vite, output `dist`).
5. Open **Environment Variables** and add:

   | Name | Value |
   |---|---|
   | `MONGODB_URI` | your Atlas string (Option A in step 3; a local `127.0.0.1` database will **not** work online) |
   | `JWT_SECRET` | any long random text |

6. Click **Deploy**. After 1–2 minutes you get a link like `https://qn-paper-genertaor.vercel.app`.
7. Check: open `https://YOUR-LINK/api/health`. It should show `{"ok":true,"database":"connected"}`.

Every new push to `main` redeploys automatically. To change a variable later: Vercel project → **Settings → Environment Variables**, then **Deployments → ⋯ → Redeploy**.

**Deploying from the command line instead (optional):**

```powershell
npx vercel login
npx vercel --prod
```

If this says *"Couldn't reach api.vercel.com. The connection was refused"*, your internet provider is blocking Vercel's API. Use the website method above, or connect to a phone hotspot / VPN and try again.

---

## 10. Problems and fixes

| Problem | Fix |
|---|---|
| `'node' is not recognized` / `'npm' is not recognized` | Install Node.js (step 1), then restart VS Code or the computer. |
| `'vite' is not recognized` or `Cannot find module 'express'` | `node_modules` is missing. Run `npm install` in that folder (step 5). |
| `MONGODB_URI is not set` / `JWT_SECRET is not set` | `server/.env` is missing or misnamed. It must be exactly `.env` inside `server` (not `.env.txt`). See step 4. |
| `Could not connect: bad auth : authentication failed` | Wrong username or password in the string. Reset the password in Atlas → *Database Users* → **Edit**, and update `.env`. |
| `Could not connect: ... timed out` / `querySrv` error | Atlas *IP Access List* doesn't include you: add `0.0.0.0/0` (step 3). Also check your internet. On some networks, try a phone hotspot. |
| `connect ECONNREFUSED 127.0.0.1:27017` | Local MongoDB isn't running. Open **Services** in Windows → **MongoDB Server** → **Start**. |
| Password has `@ # / : ?` and connection fails | Change those characters (`@` → `%40`, `#` → `%23`, `/` → `%2F`, `:` → `%3A`, `?` → `%3F`), or use a letters-and-numbers password. |
| `Port 5050 is already in use` (`EADDRINUSE`) | The API is already running in another terminal. Stop it with Ctrl + C, or close that terminal. |
| Website opens on 5174 instead of 5173 | Another copy is already using 5173. That's fine, or stop the other copy. |
| Login page shows "Something went wrong" / network error | The backend (Terminal 1) isn't running or can't reach the database. Check its output. |
| "The email or password is incorrect" with demo accounts | The demo users weren't seeded into this database. Run `npm run seed` in `server`, or use your own accounts. |
| Vercel site loads but login fails | In Vercel → Settings → Environment Variables, check `MONGODB_URI` and `JWT_SECRET`, then **Redeploy**. Open `/api/health` to see the database status. |

---

## 11. Command cheat sheet

Run in the **main project folder**:

| Command | What it does |
|---|---|
| `npm install` | Install frontend packages |
| `npm run dev` | Start the website at http://localhost:5173 |
| `npm run build` | Build the website for production into `dist/` |

Run in the **`server` folder**:

| Command | What it does |
|---|---|
| `npm install` | Install backend packages |
| `npm run check-db` | Test the database connection (changes nothing) |
| `npm run seed` | Load or update the sample data |
| `npm run seed:reset` | Empty the collections, then load the sample data |
| `npm run dev` | Start the API at http://localhost:5050/api (restarts on code changes) |
| `npm start` | Start the API without auto-restart |

---

## Credits

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) (shadcn/ui components, Unsplash photos). API details are in [server/README.md](server/README.md).
