## DevMind AI 2.0
<p align="center">
AI-powered software engineering workspace.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-blue">
  <img src="https://img.shields.io/badge/Next.js-15-black">
  <img src="https://img.shields.io/badge/FastAPI-Backend-green">
  <img src="https://img.shields.io/badge/License-MIT-purple">
</p>

## About

DevMind AI is an open-source developer toolkit
that helps software engineers understand and
improve their codebases using AI.

## Features

- AI code analysis
- GitHub repository import
- ZIP project upload
- Documentation generation
- Automated test suggestions
- Architecture review
- Error explanation
- Ollama integration
- OpenAI-compatible API

## Tech Stack

Frontend:
- Next.js
- TypeScript
- Tailwind CSS

Backend:
- Python
- FastAPI
- SQLite

AI:
- Ollama
- OpenAI-compatible providers

## Quick Start

Clone:

```bash
git clone https://github.com/mscbuild/devmindai.git
cd devmindai
```

Configure:

```bash
cp .env.example .env
```

Start Ollama locally and download a model:

```bash
ollama pull qwen2.5-coder:7b
```

Start application:

```bash
docker compose up --build
```

Open:

- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API documentation: http://localhost:8000/docs

## Running locally without Docker
~~~bash
cd devmind-ai/backend
python -m venv .venv

# Linux/macOS
source .venv/bin/activate

# Windows:
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn app.main:app --reload
~~~

## Local Development

Backend:

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```bash
cd devmind-ai/frontend
npm install
npm run dev
```

## Roadmap

- [x] FastAPI foundation
- [x] Next.js dashboard
- [x] AI integration
- [x] GitHub import
- [x] ZIP upload
- [x] Code analysis
- [x] Documentation generation
- [x] Test suggestions
- [ ] VS Code extension
- [ ] Pull request reviews
- [ ] Repository indexing
- [ ] Multi-user authentication
- [ ] Team workspace

## Contributing

Contributions are welcome!

## License

MIT


