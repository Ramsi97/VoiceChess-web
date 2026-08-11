# ♞ VoiceChess

> **Chess. Voice. Community.** — Play chess with your voice.

VoiceChess is a modern, voice-first chess web application that lets players control games using natural voice commands. Built with a dark, premium UI, it combines real-time gameplay, AI-powered bots, opening mastery training, daily puzzles, and a live spectator mode — all in one place.

---

## ✨ Features

- 🎙️ **Voice Commands** — Make moves, navigate, and control the game entirely hands-free
- ♟️ **Real-time Play** — Challenge other players online in live games
- 🤖 **Play vs Bots** — Practice against AI opponents at varying difficulty levels
- 📖 **Opening Mastery** — Drill and study chess openings interactively
- 🧩 **Daily Puzzles** — Sharpen your tactics with a new puzzle every day
- 👥 **Community** — Connect with other chess players
- 📺 **Watch Live** — Spectate ongoing games in real time
- 🔐 **Authentication** — Secure login and sign-up flow

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React 19](https://react.dev/) |
| Language | [TypeScript 6](https://www.typescriptlang.org/) |
| Build Tool | [Vite 8](https://vite.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Routing | [React Router v7](https://reactrouter.com/) |
| Forms | [React Hook Form](https://react-hook-form.com/) |
| Linting | [Oxlint](https://oxc.rs/docs/guide/usage/linter) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 18`
- **npm** `>= 9`

### Installation

```bash
# Clone the repository
git clone https://github.com/Ramsi97/VoiceChess-web.git
cd VoiceChess-web/voicechess

# Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## 📁 Project Structure

```
voicechess/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Media files (video, images)
│   ├── components/         # Reusable UI components
│   │   ├── Sidebar.tsx
│   │   ├── LoginForm.tsx
│   │   ├── SignUpForm.tsx
│   │   ├── voice_support.tsx
│   │   ├── voice_commands.tsx
│   │   ├── voice_options.tsx
│   │   ├── daily_puzzle.tsx
│   │   ├── play_bots.tsx
│   │   ├── opening_mastery.tsx
│   │   ├── community.tsx
│   │   ├── watch_live.tsx
│   │   └── final_cta.tsx
│   ├── pages/              # Route-level page components
│   │   ├── onboarding.tsx  # Landing / home page
│   │   ├── AuthPage.tsx    # Login & sign-up
│   │   ├── GamePage.tsx    # Active game view
│   │   ├── ProfilePage.tsx
│   │   ├── LearnPage.tsx
│   │   ├── PuzzlesPage.tsx
│   │   └── WatchPage.tsx
│   ├── main.tsx            # App entry point & router config
│   └── index.css           # Global styles
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🗺️ Routes

| Path | Page |
|---|---|
| `/` | Onboarding / Landing |
| `/login` | Authentication (Login / Sign Up) |
| `/game/:gameId` | Active Chess Game |
| `/profile` | User Profile |
| `/learn` | Learning Hub |
| `/puzzles` | Daily Puzzles |
| `/watch` | Watch Live Games |

---

## 🤝 Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">Made with ♞ by <a href="https://github.com/Ramsi97">Ramsi</a></p>
