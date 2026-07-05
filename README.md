# ResumeAI Pro — AI Resume Analyzer

> Enterprise-Grade ATS Resume Analyzer powered by AI (like Taleo, Workday, Oracle HCM)

## 🚀 Features

- **ATS Score Engine** — Multi-dimensional scoring simulating enterprise ATS systems
- **JD Match Analysis** — Section-by-section job description matching
- **Selection Probability** — AI-calculated selection chance with reasoning
- **Keyword Intelligence** — Missing/present keyword detection
- **Skill Gap Analysis** — Identify gaps with learning recommendations
- **Grammar & Readability** — NLP-powered writing quality check
- **PDF Report Export** — Downloadable analysis report
- **Dark Premium UI** — Glassmorphism design, fully responsive

## 📁 Project Structure

```
01-ai-resume-analyzer/
├── frontend/
│   ├── index.html          # Main UI
│   ├── css/style.css       # Premium dark theme CSS
│   └── js/main.js          # Interactive JavaScript
├── backend/
│   └── main.py             # FastAPI backend
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

## ⚡ Quick Start

### Frontend Only (No backend needed for demo)
```bash
# Just open in browser
open frontend/index.html
```

### Full Stack (with backend)
```bash
# 1. Setup environment
cp .env.example .env
# Add your API keys to .env

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run backend
cd backend
uvicorn main:app --host 0.0.0.0 --port 8001 --reload

# 4. Open frontend
open ../frontend/index.html
```

### Docker (Production)
```bash
cp .env.example .env
# Edit .env with your keys
docker-compose up -d
# App available at http://localhost:8001
```

## 🔑 API Keys Required

| Service | Purpose | Get Key |
|---------|---------|---------|
| Google Gemini | AI Analysis | [ai.google.dev](https://ai.google.dev) |
| OpenAI | Alternative AI | [platform.openai.com](https://platform.openai.com) |

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/analyze` | Analyze resume (multipart/form-data) |
| GET | `/api/health` | Health check |
| GET | `/api/templates` | JD templates |
| GET | `/api/docs` | Swagger API docs |

## 🎨 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3 (Glassmorphism), Vanilla JS |
| Backend | Python 3.11, FastAPI |
| AI/NLP | Google Gemini API, spaCy, pdfplumber |
| Deployment | Docker, Docker Compose |

## 📱 Responsive Design

- Mobile: 320px — 768px ✓
- Tablet: 768px — 1024px ✓
- Desktop: 1024px+ ✓

---

Built with ❤️ by Ritik Pandey
