# 🧠 AI Content Planner

> Generate high-quality social media content ideas instantly — powered by AI.

AI Content Planner is a full-stack web application that helps you create **Instagram story ideas, reel concepts, poster text, captions, hooks, CTAs, and content plans** based on your topic, tone, and trends.

Built for **hackathons, events, clubs, startups, innovation programs, college media teams**, and social media managers.

---

## ✨ Features

- **Topic Input** — Enter keywords or topics for content generation
- **Tone Selector** — Choose from Gen Z, Premium, Elite, Hype, Tech, Startup, and more
- **Content Type Selector** — Pick story ideas, reel ideas, poster text, hooks, CTAs, etc.
- **Trend Mode** — Toggle to infuse trending phrases like "build mode", "locked in", "execution mode"
- **Domain Selector** — Optional industry context (Health, Education, AI, Robotics, etc.)
- **AI-Powered Generation** — OpenAI GPT generates high-quality, ready-to-use content
- **Copy / Download / Regenerate** — Action buttons for all generated content
- **Modern Dark UI** — Glass morphism, purple/blue glow, dark theme

---

## 🛠️ Tech Stack

| Layer    | Technology             |
|----------|------------------------|
| Frontend | React + Vite           |
| Styling  | Tailwind CSS           |
| Backend  | Node.js + Express      |
| AI       | OpenAI API (GPT-3.5)   |

---

## 📁 Project Structure

```
ai-content-planner/
├── client/                   # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── InputPanel.jsx
│   │   │   ├── OutputPanel.jsx
│   │   │   ├── LoadingState.jsx
│   │   │   ├── ActionBar.jsx
│   │   │   └── ErrorBanner.jsx
│   │   ├── api.js
│   │   ├── constants.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                   # Express backend
│   ├── controllers/
│   │   └── generateController.js
│   ├── routes/
│   │   └── generate.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
├── package.json              # Root with dev scripts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- OpenAI API Key ([get one here](https://platform.openai.com/api-keys))

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ai-content-planner.git
cd ai-content-planner
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-your-key-here
PORT=5000
```

### 4. Run the application

```bash
# From root directory
npm run dev
```

This starts both:
- **Frontend** → http://localhost:3000
- **Backend** → http://localhost:5000

---

## 🔑 API Endpoints

### `POST /api/generate`

Generate content based on input parameters.

**Request Body:**
```json
{
  "topic": "Hackathon registration open",
  "tone": "Gen Z",
  "contentTypes": ["Story ideas", "Reel ideas", "Hook lines"],
  "trendMode": true,
  "domain": "AI"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "storyIdeas": ["...", "..."],
    "reelIdeas": ["...", "..."],
    "hookLines": ["...", "..."]
  }
}
```

### `GET /api/health`

Health check endpoint.

---

## 🎨 UI Preview

- Dark theme with black background
- Purple / blue glow effects
- Glass morphism cards
- Responsive layout (desktop and mobile)
- Loading animations with shimmer effects

---

## 📝 License

MIT

---

Built with ❤️ for hackathons and innovation programs.
