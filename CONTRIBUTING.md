## 🤝 Contributing to DevMind AI

First of all, thank you for considering contributing to DevMind AI!

We welcome contributions from developers, designers, testers, technical writers, and AI enthusiasts.

Whether you want to fix a bug, improve documentation, add an AI provider, or introduce a new feature, every contribution matters.

Our goal is to build an open-source AI-powered developer toolkit that makes software engineering smarter, easier, and more accessible.

##📌 Table of Contents
- Code of Conduct
- How to Contribute
- Development Setup
- Project Structure
- Branch Naming
- Commit Messages
- Pull Request Guidelines
- Code Guidelines
- Reporting Bugs
- Suggesting Features
- Security
- Community
  
## 🌍 Code of Conduct

We want DevMind AI to be a welcoming and inclusive open-source project.

All contributors are expected to:

- Be respectful and professional.
- Welcome different opinions and perspectives.
- Provide constructive feedback.
- Focus on solutions rather than personal criticism.
- Help create a positive development environment.

Harassment, discrimination, personal attacks, and abusive behavior are not tolerated.

## 🚀 How to Contribute

There are several ways to contribute to DevMind AI.

# 1. Report Bugs

Found something that doesn't work?

Please open a GitHub Issue and include:

- A clear description of the problem.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Relevant logs or error messages.
- Your operating system and software versions.
  
# 2. Improve Documentation

Documentation improvements are always welcome.

You can help by:

- Fixing spelling and grammar.
- Improving installation instructions.
- Adding usage examples.
- Explaining API endpoints.
- Writing tutorials.
- Translating documentation.
  
# 3. Develop New Features

You can contribute new functionality, including:

- AI provider integrations.
- Improved repository analysis.
- Documentation generation improvements.
- Test generation.
- Architecture visualization.
- Developer dashboard improvements.
- GitHub integrations.
- VS Code extensions.
  
# 4. Improve Existing Code

We welcome contributions that improve:

- Performance.
- Security.
- Reliability.
- Maintainability.
- Accessibility.
- User experience.
  
## 🛠️ Development Setup

**Prerequisites**

Before contributing, install:

Tool	Recommended Version
- Python	3.12+
- Node.js	22+
- npm	10+
- Git	Latest stable
- Ollama	Optional
- Docker	Optional
  
# Step 1. Fork the Repository

Fork DevMind AI using the GitHub interface.

Then clone your fork:

~~~bash
git clone https://github.com/mscbuild/devmindai.git
cd devmind-ai
~~~

# Step 2. Add the Upstream Repository
~~~bash
git remote add upstream https://github.com/ORIGINAL_OWNER/devmindai.git
~~~

# Step 3. Set Up the Backend
~~~bash
cd backend
python -m venv .
~~~
Activate the environment.

Linux/macOS:
~~~bash
source .venv/bin/activate
~~~
Windows:
~~~bash
.venv\Scripts\Activate.ps1
~~~
Install dependencies:
~~~bash
pip install -r requirements.txt
~~~
Start the backend:
~~~bash
uvicorn app.main:app --reload
~~~
Backend:

http://localhost:8000

## Step 4. Set Up the Frontend
Open another terminal:










Step 3. Set Up the Backend
bash
cd backend

python -m venv .venv


Activate the environment.

Linux/macOS:

bash
source .venv/bin/activate


Windows:

powershell
.venv\Scripts\Activate.ps1


Install dependencies:

bash
pip install -r requirements.txt


Start the backend:

bash
uvicorn app.main:app --reload


Backend:

http://localhost:8000

Step 4. Set Up the Frontend

Open another terminal:

bash
cd frontend

npm install


Create .env.local:

env
NEXT_PUBLIC_API_URL=http://localhost:8000


Start the development server:

bash
npm run dev


Frontend:

http://localhost:3000

Step 5. Configure AI

For local AI development, install Ollama:

https://ollama.com

Download a coding model:

bash
ollama pull qwen2.5-coder:7b


Configure the backend .env file:

env
AI_PROVIDER=ollama
AI_BASE_URL=http://localhost:11434/v1
AI_MODEL=qwen2.5-coder:7b
AI_API_KEY=local


You can also use an OpenAI-compatible provider.

📁 Project Structure

Please keep new files organized according to the existing architecture.

text
devmind-ai/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── public/
│
├── backend/
│   └── app/
│       ├── routers/
│       ├── main.py
│       ├── ai.py
│       ├── analyzer.py
│       ├── scanner.py
│       ├── config.py
│       └── database.py
│
├── docs/
├── data/
├── README.md
├── CONTRIBUTING.md
├── LICENSE
└── docker-compose.yml


Avoid introducing unnecessary dependencies or duplicating existing functionality.

🌿 Branch Naming

Use descriptive branch names.

Recommended prefixes:

Prefix	Purpose
feature/	New functionality
fix/	Bug fixes
docs/	Documentation
refactor/	Code improvements
test/	Tests
security/	Security improvements

Examples:

bash
feature/github-integration
feature/new-ai-provider
fix/repository-scanner
docs/installation-guide
refactor/backend-analyzer
test/api-endpoints


Create a branch before making changes:

bash
git checkout -b feature/my-feature

📝 Commit Message Convention

We recommend using Conventional Commits.

Format:

text
<type>: <description>


Supported types:

Type	Description
feat	New feature
fix	Bug fix
docs	Documentation
style	Formatting changes
refactor	Code refactoring
test	Tests
perf	Performance improvements
security	Security improvements
chore	Maintenance

Examples:

bash
git commit -m "feat: add GitHub repository import"

git commit -m "fix: handle invalid ZIP archives"

git commit -m "docs: improve installation guide"

git commit -m "refactor: improve AI analyzer"


Write clear and meaningful commit messages.

🔄 Pull Request Guidelines

Before submitting a Pull Request:

Make sure your changes are focused.
Follow the existing project architecture.
Test your changes locally.
Update documentation when necessary.
Remove temporary files and debugging code.
Never commit API keys, passwords, or private data.
Explain any new dependencies.
Pull Request Process
Fork the repository.
Create a feature branch.
Implement your changes.
Run relevant checks.
Commit your changes.
Push your branch.
Open a Pull Request against the main branch.

Push your branch:

bash
git add .

git commit -m "feat: describe your contribution"

git push origin feature/my-feature

Pull Request Description

Please include:

What was changed?
Why was the change needed?
How can it be tested?
Are there any breaking changes?
Are screenshots available for UI changes?

Keep Pull Requests focused and easy to review.

💻 Code Guidelines
Python / FastAPI
Follow PEP 8 conventions.
Use type hints where appropriate.
Prefer clear function and variable names.
Use Pydantic for request validation.
Handle exceptions explicitly.
Keep API routes organized.
Avoid unnecessary blocking operations in async endpoints.
Never expose secrets in API responses.

Example:

python
async def analyze_repository(
    project_path: str
) -> dict:
    """
    Analyze a software repository.

    Args:
        project_path: Repository directory.

    Returns:
        Analysis results.
    """
    # Implementation
    return {}

TypeScript / Next.js
Use TypeScript strict mode.
Prefer functional React components.
Use reusable components.
Keep API requests in the appropriate library modules.
Handle loading and error states.
Follow accessible UI practices.
Avoid unnecessary client-side dependencies.

Example:

tsx
interface Project {
  id: string;
  name: string;
  source: string;
}

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <div>
      <h3>{project.name}</h3>
      <p>{project.source}</p>
    </div>
  );
}

AI Integration Guidelines

When contributing to AI functionality:

Support configurable model providers where practical.
Avoid hardcoding API credentials.
Handle API timeouts and failures.
Validate external responses.
Treat repository contents as untrusted input.
Avoid claiming that generated code has been tested unless it actually has.
Make AI-generated recommendations understandable and reviewable.
🧪 Testing

All contributions should be tested before submission.

Backend

Run:

bash
cd backend

python -m compileall app


For API and unit tests, we welcome pytest-based test coverage.

bash
pip install pytest httpx

pytest

Frontend

Run:

bash
cd frontend

npm run build


Run lint checks:

bash
npm run lint


Please include tests for new functionality whenever practical.

Do not submit changes that knowingly break existing functionality.

🐛 Reporting Bugs

Use GitHub Issues to report bugs.

A useful bug report should include:

text
Title:
[BUG] Short description

Environment:
- OS:
- Python:
- Node.js:
- DevMind AI version:

Description:
What happened?

Steps to reproduce:
1.
2.
3.

Expected behavior:

Actual behavior:

Logs / Screenshots:


Please search existing issues before opening a duplicate report.

💡 Suggesting Features

We welcome ideas that improve the developer experience.

When proposing a feature, explain:

What problem does it solve?
Who would benefit from it?
How should it work?
Are there existing alternatives?
Does it require new dependencies or external services?

Major architectural changes should be discussed before implementation.

🔐 Security

If you discover a security vulnerability, please do not publish exploit details in a public GitHub Issue.

Report it privately through the repository's configured GitHub Security Advisories or designated security contact.

Never include:

API keys.
Passwords.
Authentication tokens.
Private repository contents.
Personal information.

Security-related contributions are especially appreciated.

🧭 Contribution Priorities

The following areas are particularly valuable.

High Priority
Repository scanning improvements.
Better AI context management.
Security hardening.
Automated testing.
Improved GitHub integration.
Documentation improvements.
Medium Priority
Additional AI providers.
Architecture visualization.
Analysis report export.
Improved dashboard UX.
Performance optimization.
Future Development
VS Code extension.
AI Pull Request reviewer.
Team collaboration.
Advanced code search.
AI-assisted code modifications.
🌟 Recognition

We appreciate every contributor.

Contributors may be recognized in:

GitHub contributor statistics.
Release notes.
Project documentation.
Community acknowledgements.

Thank you for helping make DevMind AI better!

№№📬 Community
GitHub Issues: Report bugs and discuss improvements.
GitHub Pull Requests: Submit code contributions.
GitHub Discussions: Share ideas and ask questions, if enabled.

Repository:

https://github.com/YOUR_USERNAME/devmindai

<p align="center">

🧠 DevMind AI

Think Smarter. Code Better. Build Faster.

Thank you for contributing to open-source software! 💜

</p>
