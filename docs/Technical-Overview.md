# SympaLink: Technical Overview & Setup

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion (for animations), Lucide React (icons).
- **Backend**: FastAPI (Python), Pydantic (data validation).
- **Communication**: REST API (JSON).
- **Deployment**: Dockerized (Frontend & Backend).

## Architecture
SympaLink follows a modern **Client-Server Architecture**:
1. **Presentation Layer**: React-based UI with glassmorphism design tokens.
2. **Logic Layer**: FastAPI endpoints for mood processing and recommendation logic.
3. **AI Component**: Simulates sentiment analysis with an extensible keyword-based engine (can be upgraded to BERT/GPT-4 easily).

## Installation & Setup

### Prerequisites
- Python 3.9+
- Node.js 18+
- Docker (optional for containerized run)

### Running Locally

#### Backend
```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

#### Frontend
```bash
cd code/frontend
npm install
npm run dev
```

## Future Enhancements
- Integration with external AI APIs (OpenAI/HuggingFace).
- User Profile and Mood History tracking using PostgreSQL.
- Voice-to-Text emotional analysis.
- PWA (Progressive Web App) support for mobile installation.
