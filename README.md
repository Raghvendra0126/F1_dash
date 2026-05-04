# 🏎️ F1 Dashboard

A modern Formula 1 dashboard with live standings, race calendar, and real-time updates.

---

## 📋 Prerequisites

- **Node.js** installed on your PC (v16 or higher)
- **npm** (comes with Node.js)

---

## 🚀 How to Run (Every Time)

### Step 1: Open TWO terminals (Command Prompt / PowerShell)

### Step 2: Start the Backend (Terminal 1)

```bash
cd D:\project\F1_2\backend
node src/server.js
```

You should see:
```
╔═══════════════════════════════════════════╗
║   🏎️  F1 Dashboard Backend                ║
║   Running on port 3001                    ║
╚═══════════════════════════════════════════╝
```

### Step 3: Start the Frontend (Terminal 2)

```bash
cd D:\project\F1_2\frontend
npm run dev
```

You should see:
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://127.0.0.1:5173/
```

### Step 4: Open in Browser

Go to **http://127.0.0.1:5173/** in your browser.

---

## 🛑 How to Stop

- Press **Ctrl + C** in both terminals to stop the servers.

---

## 📁 Project Structure

```
D:\project\F1_2\
├── backend/          ← API server (Express + Socket.io)
│   └── src/
│       ├── server.js
│       ├── routes/
│       ├── services/
│       └── jobs/
├── frontend/         ← React app (Vite + Tailwind)
│   ├── public/images/   ← Your background images
│   └── src/
│       ├── pages/
│       ├── components/
│       ├── hooks/
│       └── utils/
├── dashboard.jpg     ← Your background images
├── drivers.webp
├── constructor.jpg
└── callender.jpg
```

---

## ⚠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| `EADDRINUSE: port 3001` | Another backend is already running. Close it or restart your PC |
| `Port 5173 is in use` | Close the other terminal running Vite, or use the alternate port shown |
| Page shows no data | Make sure the backend (Terminal 1) is running first |
| `npm` not found | Install Node.js from https://nodejs.org |
