# Video Competitor Intelligence & Report Generator

A production-ready full-stack market intelligence platform. Enter your company name and up to 4 competitor company names to fetch real-time YouTube channel and video metrics, run weighted performance evaluations, generate AI-driven marketing gap reports, view an interactive dashboard, and programmatically export premium, widescreen 10-slide PowerPoint pitch decks.

---

## 1. Directory Structure

```
mypromovideos/
 ├── backend/
 │    ├── api/                 # FastAPI router routes (generate, status, export)
 │    │    ├── __init__.py
 │    │    └── routes.py
 │    ├── services/            # Core report orchestrator
 │    │    ├── __init__.py
 │    │    └── report_service.py
 │    ├── database/            # SQLite connection sessions
 │    │    ├── __init__.py
 │    │    └── db.py
 │    ├── models/              # SQLAlchemy Database ORMs & Pydantic serializers
 │    │    ├── __init__.py
 │    │    └── schemas.py
 │    ├── youtube/             # YouTube Data API client and Fallback Simulator
 │    │    ├── __init__.py
 │    │    └── client.py
 │    ├── ai/                  # AI Strategic Advisor (Gemini/OpenAI) and local simulator
 │    │    ├── __init__.py
 │    │    └── analyzer.py
 │    ├── ppt/                 # Widescreen 10-slide PowerPoint PPTX writer
 │    │    ├── __init__.py
 │    │    └── generator.py
 │    ├── utils/               # Weighted scoring and metric algorithms
 │    │    ├── __init__.py
 │    │    └── scoring.py
 │    ├── main.py              # FastAPI launch file
 │    └── requirements.txt     # Python backend dependencies
 ├── frontend/
 │    ├── src/
 │    │    ├── assets/         # CSS style variables
 │    │    ├── components/     # High-fidelity visual cards and charts
 │    │    ├── context/        # AppContext state, theme toggler, API requests
 │    │    │    └── AppContext.jsx
 │    │    ├── pages/          # LandingPage, LoadingPage, and DashboardPage
 │    │    │    ├── LandingPage.jsx
 │    │    │    ├── LoadingPage.jsx
 │    │    │    └── DashboardPage.jsx
 │    │    ├── App.jsx         # Conditional bootstrapper
 │    │    ├── index.css       # Tailwind base layers, fonts, glassmorphism
 │    │    └── main.jsx        # Bootloader
 │    ├── tailwind.config.js   # Premium SaaS dark theme configuration
 │    ├── postcss.config.js
 │    └── vite.config.js
 ├── README.md                 # Product documentation (This file)
 └── .gitignore
```

---

## 2. API Endpoints

The FastAPI backend exposes three main RESTful endpoints:

*   `POST /api/generate-report`: Triggers a new competitor intelligence request. It schedules the heavy statistical gathering task as a background thread and returns the Report ID instantly.
*   `GET /api/report/{id}`: Returns the current state (`processing`, `completed`, `failed`), all gathered channels and video parameters, metrics summaries, and parsed AI gap/roadmap advisories.
*   `GET /api/download-ppt/{id}`: Generates a pixel-perfect, custom-designed widescreen PowerPoint presentation incorporating metrics grids, card boundaries, and embedded styled Matplotlib bar charts on the fly.

---

## 3. Environment Variables Configuration

Create a `.env` file inside the `backend/` folder (or set them globally in your host provider):

```env
# Optional: Developer API Keys
YOUTUBE_API_KEY=your_google_youtube_v3_api_key
GEMINI_API_KEY=your_google_gemini_api_key
OPENAI_API_KEY=your_openai_api_key
```

> [!NOTE]
> **No Credentials? No Problem!**
> If you leave these environment variables blank (or clear the optional input fields on the landing page), our customized local simulator generates extremely realistic, statistically consistent competitor data matching standard brand parameters. This allows seamless evaluation of all components (dashboard, Recharts, and slide downloads) instantly!

---

## 4. Local Quick Start Guide

### Step 1: Run the Backend
1.  Navigate to the `backend/` folder.
2.  Activate the virtual environment:
    ```powershell
    # Windows PowerShell
    .\venv\Scripts\activate
    ```
3.  Install requirements (if not done):
    ```bash
    pip install -r requirements.txt
    ```
4.  Launch the FastAPI server:
    ```bash
    python main.py
    ```
    The server will startup on `http://localhost:8000`.

### Step 2: Run the Frontend
1.  Navigate to the `frontend/` folder.
2.  Install packages:
    ```bash
    npm install
    ```
3.  Launch the Vite dev server:
    ```bash
    npm run dev
    ```
    The browser will open the landing page automatically on `http://localhost:5173`.

---

## 5. Deployment Procedures

### Frontend → Vercel
1.  Create a free Vercel account.
2.  Install the Vercel CLI or connect your GitHub repository.
3.  Deploy easily by running:
    ```bash
    vercel
    ```
4.  Configure the build directories:
    *   **Framework Preset**: Vite
    *   **Root Directory**: `frontend`
    *   **Build Command**: `npm run build`
    *   **Output Directory**: `dist`

### Backend → Render / Railway
1.  Create a Render account.
2.  Create a new Web Service and link your repository.
3.  Set the service configuration:
    *   **Environment**: Python
    *   **Root Directory**: `backend`
    *   **Build Command**: `pip install -r requirements.txt`
    *   **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5.  Under "Environment Variables", optionally add `YOUTUBE_API_KEY`, `GEMINI_API_KEY`, or `OPENAI_API_KEY`.
