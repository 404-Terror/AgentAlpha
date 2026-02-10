# Trading AI Platform

A full-stack application combining AI agents with real-time market data analysis to provide intelligent trading insights. The platform features a Python FastAPI backend with specialized agents for market analysis and a Next.js frontend for user interaction.

## Tech Stack

**Backend:**
- Python 3.8+
- FastAPI
- Uvicorn
- Pandas & NumPy for data analysis
- yfinance for market data
- Ollama for LLM capabilities

**Frontend:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Chart.js for data visualization
- Axios for API communication

## Prerequisites

Before you begin, ensure you have the following installed:
- **Python 3.8 or higher** ([Download](https://www.python.org/downloads/))
- **Node.js 18 or higher** ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Ollama** (for LLM support) ([Download](https://ollama.ai))

## Installation Guide

### 1. Clone the Repository

```bash
git clone <repository-url>
cd trading-ai-platform
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
cd backend
python -m venv venv
```

**On Windows:**
```bash
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

Then install the required packages:
```bash
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Prerequisites: Start Ollama

Before starting the backend, ensure Ollama is running:

```bash
ollama serve
```

Keep this terminal running in the background. Ollama will be available at `http://localhost:11434`

**Note:** If you haven't pulled a model yet, you can pull one with:
```bash
ollama pull llama2
```

### Start the Backend Server

1. Navigate to the backend directory:
```bash
cd backend
```

2. Activate the virtual environment:

**On Windows:**
```bash
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

3. Start the FastAPI server:
```bash
python -m uvicorn app.main:app --reload
```

The backend will be available at `http://localhost:8000`

**API Documentation:** Visit `http://localhost:8000/docs` for interactive API documentation

### Start the Frontend Application

1. In a new terminal, navigate to the frontend directory:
```bash
cd frontend
```

2. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Project Structure

```
trading-ai-platform/
├── backend/
│   ├── requirements.txt          # Python dependencies
│   └── app/
│       ├── main.py               # FastAPI application entry point
│       ├── orchestrator.py        # Agent orchestration logic
│       ├── agents/                # AI agents for market analysis
│       │   ├── base.py
│       │   ├── risk_agent.py
│       │   ├── trend_agent.py
│       │   └── volatility_agent.py
│       ├── llm/                   # LLM client integration
│       │   └── ollama_client.py
│       └── services/              # Business logic services
│           └── market_data.py
└── frontend/
    ├── package.json               # Node.js dependencies
    ├── next.config.ts             # Next.js configuration
    ├── tsconfig.json              # TypeScript configuration
    └── app/
        ├── page.tsx               # Home page
        ├── layout.tsx             # Root layout
        └── components/
            ├── AgentPanel.tsx     # Agent interface component
            └── Chart.tsx          # Data visualization component
```

## Development Workflow

1. **Make changes** to backend or frontend code
2. **Backend changes** will auto-reload due to `--reload` flag
3. **Frontend changes** will hot-reload automatically in Next.js
4. **View API docs** at `http://localhost:8000/docs` to test endpoints

## Available Scripts

### Backend
- `python -m uvicorn app.main:app --reload` - Start development server

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint checks

## Troubleshooting

### Backend Issues
- **Port 8000 in use:** Change the port with `--port 8001`
- **Module not found:** Ensure virtual environment is activated and dependencies are installed
- **Ollama connection error:** Make sure Ollama is running

### Frontend Issues
- **Port 3000 in use:** The app will prompt to use another port
- **Dependencies conflict:** Delete `node_modules` and `package-lock.json`, then run `npm install` again

## API Endpoints

The backend provides RESTful API endpoints for:
- Market data retrieval
- Agent-based analysis
- Trading recommendations

See `http://localhost:8000/docs` for complete API documentation.

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

[Add your license information here]

## Support

For issues or questions, please open an issue in the repository.
