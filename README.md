# AI Personality Cloner

AI Personality Cloner is a full-stack web application that allows users to upload writing samples (chat logs, tweets, emails) and generate a personality profile using the **Google Gemini API**. Once generated, users can chat with an AI clone mimicking that specific personality, tone, and humor.

## Features

- **Upload Data:** Drag & drop text files or paste raw text to be analyzed.
- **AI Personality Analysis:** Uses Gemini to extract traits, style, tone, and typical phrases.
- **Chat Interface:** A clean, modern ChatGPT-like interface to converse with the generated persona.
- **Premium UI:** Built with an aesthetic dark mode featuring glassmorphism elements, gradients, and micro-animations.

## Technology Stack

- **Frontend:** React, Vite, React Router, Framer Motion, Lucide Icons
- **Backend:** Node.js, Express, Multer (for file uploads)
- **AI Integration:** `@google/genai` (Google Gemini API - `gemini-2.5-flash`)

## Project Structure

```text
AIPersonalityChatbot/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Home, Upload, and Chat UI components
│   │   ├── App.jsx         # Main router setup
│   │   ├── index.css       # Global Vanilla CSS styling
│   │   └── main.jsx        # App entry point
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js Express backend
│   ├── controllers/
│   │   └── personalityController.js # Gemini API logic
│   ├── routes/
│   │   └── api.js          # Express routing
│   ├── .env                # API Keys (Not checked into version control)
│   ├── server.js           # Server initialization
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- A Google Gemini API Key from Google AI Studio.

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <your-repo-url>
   cd AIPersonalityChatbot
   ```

2. **Setup the Backend:**
   Navigate into the `server` directory and install dependencies.
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Setup the Frontend:**
   Navigate into the `client` directory and install dependencies.
   ```bash
   cd ../client
   npm install
   ```

### Running the Application Locally

You will need two terminal windows open to run both the frontend and backend servers simultaneously.

**Terminal 1 (Backend):**
```bash
cd server
node server.js
```
*The server will start on `http://localhost:5000`*

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```
*The Vite frontend will start on usually `http://localhost:5173`*

Open your browser and navigate to the frontend URL to start cloning personalities!

## Disclaimer
The AI Personality Cloner is for entertainment and experimentation purposes. Depending on the writing samples provided, the AI can make mistakes or hallucinate.
