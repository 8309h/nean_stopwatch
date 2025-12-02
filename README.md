
# **⏱️ AI-Enhanced Neon Stopwatch**

A modern, fully responsive, neon-themed stopwatch built with **HTML, CSS, and Vanilla JavaScript**, enhanced with **AI-assisted logic, UX optimization, and debugging**.
Features include circular progress animation, lap tracking, history persistence, and dynamic sound effects.

---

## 🚀 Live Demo

🔗 **Netlify:** [https://your-demo-link.netlify.app](https://neanstopwatch.netlify.app/)

---

## 🌟 Features

### 🔹 Neon Circular Timer Ring

Dynamic SVG progress animation synced with real-time seconds.

### 🔹 Laps System

Record unlimited laps with timestamps displayed instantly.

### 🔹 History Tracking (LocalStorage)

Automatically saves completed stopwatch runs, even after refresh.

### 🔹 AI-Enhanced Development

AI contributed to:

* Architecture & logic planning
* Debugging & optimization
* Sound engine generation
* UI/UX improvements
* Mobile responsiveness
* Circular SVG animation logic

### 🔹 Sound Engine (Web Audio API)

Different tones for Start, Pause, Lap, and Reset.

### 🔹 Dark / Light Theme Toggle

User preference saved automatically.

### 🔹 Mobile-Friendly Responsive Design

Optimized **Option B Layout** for clean mobile experience:

* Centered circular timer
* Buttons arranged neatly in two rows
* Lap button centered
* Full-width Laps & History sections

---

## 🧠 Tech Stack

**Frontend:**
HTML, CSS, JavaScript
SVG Animations
Responsive Media Queries

**Browser APIs:**
LocalStorage
Web Audio API
DOM API

**AI Assistance:**
ChatGPT (architecture, debugging, UI optimization)

---



## 🛠️ Setup & Installation

1. Clone the repository:
   `git clone https://github.com/8309h/Neon-Stopwatch-AI.git`

2. Open the folder:
   `cd Neon-Stopwatch-AI`

3. Open `index.html` in your browser
   or run via VS Code Live Server.

✔ No backend required
✔ No frameworks needed

---

## 🧪 How It Works

### 🎯 Timer Logic

The stopwatch calculates time using:
`startTime = Date.now() - elapsedTime;`
This ensures correct continuation after pause.

### 🔄 Circular Progress Animation

Uses SVG `strokeDashoffset` changes mapped to the current second.

### 💾 LocalStorage History

Saves the previous 20 stopwatch runs.

### 🔊 Sound Engine

Generated entirely using Web Audio API oscillators.

---

## 🤝 Contributing

Pull requests and ideas are always welcome.

---

## 📜 License

MIT License

---

## 👨‍💻 Author

**Harshal Wagh**
📧 Email: [harshalw.work@gmail.com](mailto:harshalw.work@gmail.com)
🔗 GitHub: [https://github.com/8309h](https://github.com/8309h)
🔗 Portfolio: [https://8309harshalwagh.netlify.app](https://8309harshalwagh.netlify.app)
