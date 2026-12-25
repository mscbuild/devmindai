<div align="center"> 
 
## 🧠 DevMind AI 2.0
 
# Your AI-Powered Software Engineering Assistant
 ![](https://komarev.com/ghpvc/?username=mscbuild) 
 ![](https://img.shields.io/github/license/mscbuild/devmindai) 
 ![](https://img.shields.io/badge/PRs-Welcome-green)
 ![](https://img.shields.io/github/languages/code-size/mscbuild/devmindai)
![](https://img.shields.io/badge/code%20style-python-green)
![](https://img.shields.io/github/stars/mscbuild)
![](https://img.shields.io/badge/Topic-Github-lighred)
![](https://img.shields.io/website?url=https%3A%2F%2Fgithub.com%2Fmscbuild)

Understand code. Detect problems. Generate documentation. Improve architecture. Build better software.

DevMind AI is an open-source AI-powered developer toolkit designed to help developers understand, analyze, document, test, and improve software projects.

Connect a GitHub repository, upload your source code, select an AI model, and let DevMind AI help you understand your codebase.

Run AI locally with Ollama or connect to an OpenAI-compatible API. Your development workflow, your models, your control.
</div>

<p align="center">
<img src="https://img.shields.io/badge/version-2.0.0-8B5CF6?style=for-the-badge" alt="Version">
<img src="https://img.shields.io/badge/license-MIT-22C55E?style=for-the-badge" alt="License">
<img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js">
<img src="https://img.shields.io/badge/FastAPI-Python-009688?style=for-the-badge&logo=fastapi" alt="FastAPI">
</p>

<p align="center">
<a href="#-features">Features</a> •
<a href="#-screenshots">Screenshots</a> •
<a href="#-installation">Installation</a> •
<a href="#-configuration">Configuration</a> •
<a href="#-api">API</a> •
<a href="#-roadmap">Roadmap</a> •
<a href="#-contributing">Contributing</a>
</p>

## 🚀 What is DevMind AI?

Software projects become increasingly difficult to understand and maintain as they grow.

Developers spend hours exploring unfamiliar repositories, writing documentation, debugging errors, creating tests, and reviewing architecture.

# DevMind AI brings these workflows together in one intelligent workspace.

It combines a modern web dashboard, a Python backend, source-code scanning, and configurable AI providers to help developers work more efficiently.

# The vision

Create an open-source AI engineering platform that makes advanced software analysis accessible to every developer — without forcing them to depend on a single AI provider or cloud service.

## ✨ Features
# 🔍 Intelligent Code Analysis

Analyze existing repositories and get AI-generated insights about:

- Code quality and maintainability.
- Potential bugs and problematic patterns.
- Performance bottlenecks.
- Security concerns.
- Code organization.
- Recommended improvements.

Analysis results can reference source files and provide explanations for identified issues.

# 📚 Automatic Documentation Generation

Generate structured Markdown documentation for your projects.

- Project overview.
- Feature descriptions.
- Installation instructions.
- Configuration guides.
- Usage examples.
- Architecture explanations.
  
# 🧪 AI Test Generator

Accelerate test development with AI-generated test suggestions.

- Test scenarios.
- Edge cases.
- Expected results.
- Python pytest examples.
- Recommendations for missing test coverage.
  
# 🏗️ Architecture Intelligence

Understand the structure of unfamiliar software projects.

- Identify project components.
- Explore source-file organization.
- Review dependencies and separation of concerns.
- Discover potential architectural weaknesses.
- Get recommendations for better maintainability.
  
# 🐛 Error Explanation

Paste an error message and let AI investigate it using the available project context.

Receive:

- Error explanations.
- Possible root causes.
- Relevant source files.
- Debugging suggestions.
- Potential solutions.
  
# 🔗 GitHub Repository Import

Import public GitHub repositories directly into your workspace.

- Repository URL import.
- Source-code extraction.
- Automatic project registration.
- Repository analysis.
  
# 🤖 Multiple AI Providers

Choose the AI infrastructure that works best for your environment.

- Provider	Description
- Ollama	Run AI models locally
- OpenAI-compatible API	Connect supported remote or self-hosted APIs
- Custom model endpoints	Configure compatible API endpoints

You control the provider, model, and connection settings.

# 🌙 Modern Developer Dashboard

A dark-themed web interface designed for everyday development workflows.

- Project management.
- AI analysis workspace.
- Generated reports.
- AI provider settings.
- Responsive layout.

## 🖥️ Screenshots 

 <img width="1345" height="636" alt="68" src="https://github.com/user-attachments/assets/d407d90e-cbc1-4d05-a340-702fd6dd9c8d" />

 

# 🛠️ Technology Stack
**Frontend**
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Lucide Icons
- React Markdown
  
**Backend**
- Python 3.12
- FastAPI
- Pydantic
- HTTPX
- SQLite
  
**AI Infrastructure**
- Ollama
- OpenAI-compatible Chat Completions API
- Configurable AI models
  
**Deployment**
- Docker
- Docker Compose
- Local development environment
  
# 🏗️ Architecture
~~~bash
                  DEVMIND AI 2.0
                        |
          +-------------+-------------+
          |                           |
     FRONTEND                     BACKEND
          |                           |
      Next.js                     FastAPI
      TypeScript                      |
          |               +-----------+-----------+
          |               |           |           |
     Web Dashboard     Scanner    Analyzer    Storage
                          |           |
                          |        AI Client
                          |           |
                    Repository   +----+----+
                    Files        |         |
                              Ollama   OpenAI
                              Local    Compatible
~~~                              

Project Structure
~~~bash
devmind-ai/
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── projects/
│   │   ├── analysis/
│   │   └── settings/
│   │
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── package.json
│   └── Dockerfile
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── schemas.py
│   │   ├── ai.py
│   │   ├── scanner.py
│   │   ├── analyzer.py
│   │   └── routers/
│   │
│   └── requirements.txt
│
├── data/
├── docs/
├── Dockerfile.backend
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
~~~

# 📋 Requirements

Before installing DevMind AI, make sure you have:

- Requirement	Version
- Python	3.12+
- Node.js	22+
- npm	10+
- Git	Latest stable
- Docker	Optional
- Ollama	Optional

>[!NOTE] 
>An AI provider must be configured before running AI analysis.

# ⚡ Installation
**Option 1 — Docker Installation (Recommended)**

The easiest way to start the application.

**1. Clone the repository**

~~~bash
git clone https://github.com/mscbuild/devmindai.git

cd devmindai
~~~

**2. Create environment configuration**

Linux/macOS:

~~~bash
cp .env.example .env
~~~


Windows PowerShell:

~~~bash
Copy-Item .env.example .env
~~~


**3. Configure your AI provider**

Open .env and configure:

~~~bash
AI_PROVIDER=ollama
AI_BASE_URL=http://host.docker.internal:11434/v1
AI_MODEL=qwen2.5-coder:7b
AI_API_KEY=local

DATA_DIR=/app/data
MAX_UPLOAD_MB=50
MAX_FILES=500
MAX_CONTEXT_CHARS=60000
~~~


**4. Start Ollama**

Install Ollama from:

https://ollama.com/download

Download the model:

~~~bash
ollama pull qwen2.5-coder:7b
~~~


Make sure Ollama is running and accessible from Docker.

**5. Build and launch**

~~~bash
docker compose up --build -d
~~~


**6. Open DevMind AI**

Service	URL

- Web Dashboard	http://localhost:3000
- Backend API	http://localhost:8000
- API Documentation	http://localhost:8000/docs
- Health Check	http://localhost:8000/health

To stop:

~~~bash
docker compose down
~~~

## Option 2 — Manual Installation

Run frontend and backend independently.

**Step 1. Clone the repository**
~~~bash
git clone https://github.com/mscbuild/devmindai.git

cd devmindai
~~~

**Step 2. Configure Backend**
~~~bash
cd backend
~~~


Create a Python virtual environment:

~~~bash
python -m venv .venv
~~~


Activate it.

Linux/macOS:

~~~bash
source .venv/bin/activate
~~~


Windows PowerShell:

~~~bash
.venv\Scripts\Activate.ps1
~~~


Install dependencies:

~~~bash
pip install -r requirements.txt
~~~


Start the API:

~~~bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
~~~


Backend will be available at:

http://localhost:8000

**Step 3. Configure Frontend**

Open a second terminal:

~~~bash
cd devmind-ai/frontend
~~~


Install packages:

~~~bash
npm install
~~~


Create .env.local:

~~~bash
NEXT_PUBLIC_API_URL=http://localhost:8000
~~~


Start development server:

~~~bash
npm run dev
~~~


Frontend will be available at:

http://localhost:3000

## 🤖 AI Configuration
**Using Ollama (Local AI)**

Ollama allows you to run compatible language models locally.

Install:

https://ollama.com

Download a coding model:

~~~bash
ollama pull qwen2.5-coder:7b
~~~


Configure:

~~~bash
AI_PROVIDER=ollama
AI_BASE_URL=http://localhost:11434/v1
AI_MODEL=qwen2.5-coder:7b
AI_API_KEY=local
~~~


For Docker, use:

~~~bash
AI_BASE_URL=http://host.docker.internal:11434/v1
~~~


The exact model and available resources depend on your hardware.

**Using an OpenAI-Compatible API**

Configure a compatible provider:

~~~bash
AI_PROVIDER=openai-compatible
AI_BASE_URL=https://YOUR_PROVIDER/v1
AI_MODEL=YOUR_MODEL_NAME
AI_API_KEY=YOUR_API_KEY
~~~


Use a provider that implements the Chat Completions API.

**Security:** Never commit API keys to GitHub. Keep secrets in environment variables and use protected server-side configuration.

## 🔌 API

DevMind AI exposes a REST API through FastAPI.

Projects
Method	Endpoint	Description
GET	/api/projects	List projects
POST	/api/projects/github	Import GitHub repository
POST	/api/projects/upload	Upload ZIP archive
## AI Analysis
Method	Endpoint	Description
POST	/api/analysis	Analyze project
POST	/api/explain	Explain an error
GET	/api/reports/{project_id}	Get project reports
## Settings
Method	Endpoint	Description
GET	/api/settings	Get AI settings
PUT	/api/settings	Update AI settings
POST	/api/settings/test	Test AI connection

# Interactive API documentation:

http://localhost:8000/docs

## 🔐 Security & Privacy

DevMind AI is designed with local-first development in mind.

Important security considerations:

- Local Ollama models can reduce the need to transmit source code to external AI providers.
- Remote AI providers may receive code context sent for analysis.
- API keys should never be committed to source control.
- Uploaded repositories should be treated as untrusted input.
- Production deployments should implement authentication and access control.
- Repository scanning should use resource limits and isolated storage.
- AI-generated code and recommendations must be reviewed before use.

DevMind AI does not execute generated code or tests automatically in its current implementation.

## 🗺️ Roadmap

The following roadmap describes planned development, not features already completed.

**Version 2.x**
- Modern Next.js dashboard foundation
- FastAPI backend foundation
- GitHub import endpoint
- ZIP upload endpoint
- Ollama integration
- OpenAI-compatible API integration
- AI code analysis
- Documentation generation
- Test generation suggestions
- Architecture review
  
**Version 2.1**
- Improved repository indexing
- Better code context retrieval
- Analysis history interface
- Export reports as Markdown
- More detailed project statistics
- Improved security and authentication
  
**Version 3.0**
- AI Pull Request Reviewer
- GitHub integration and webhooks
- Interactive architecture diagrams
- VS Code extension
- Multi-agent development workflows
- AI-assisted code modifications
- Team workspaces
- Advanced repository search

## 🤝 Contributing

Contributions are welcome!

Whether you want to fix a bug, improve the UI, add a new AI provider, or introduce a new analysis feature, your contribution can help make DevMind AI better.

**How to contribute**
1.Fork the repository.
2.Create a feature branch.
3.Implement your changes.
4.Test your implementation.
5.Submit a Pull Request.

Example:

~~~bash
git checkout -b feature/my-
 
git add .

git commit -m "feat: add new feature"

git push origin feature/my-feature
~~~


Please include a clear description of your changes in Pull Requests.

## 💡 Why DevMind AI?
Traditional Workflow	With DevMind AI
Manually explore repositories	AI-assisted code understanding
Write documentation manually	AI-generated documentation
Create test scenarios from scratch	AI-assisted test generation
Debug without project context	Context-aware error explanations
Review architecture manually	AI-assisted architecture review
Depend on one AI provider	Configurable AI infrastructure

The goal is not to replace developers.

The goal is to give developers better tools, better insights, and more control over their development workflow.

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

See LICENSE for details.

## ⭐ Support the Project

If you find DevMind AI useful:

- Give the repository a ⭐ Star.
- Report bugs through GitHub Issues.
- Suggest new features.
- Share the project with other developers.
- Contribute improvements.

Every contribution helps the project grow.

<p align="center">

## 🧠 DevMind AI 2.0

**Think Smarter. Code Better. Build Faster.**

Open Source • AI Powered • Developer Focused

Made for developers, by developers.

</p>

<!--
keywords: ai workflows, ai automation, ai examples, ai templates, no-code automation, ai bot workflows, openai, webhook automation, ai development, claude, gemini, script, python, ai powered
-->
