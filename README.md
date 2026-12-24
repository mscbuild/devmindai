
# DevMind AI 🚀

### Your AI-powered software engineering assistant.

DevMind AI is an open-source toolkit that helps
developers understand, analyze, test and improve
software projects using AI.

## ✨ Features

- 🔍 Intelligent code analysis
- 📚 Automatic documentation generation
- 🧪 AI-powered test generation
- 🐛 Error and traceback explanation
- 🏗️ Architecture recommendations
- 🖥️ Local AI support with Ollama
- 🔌 OpenAI-compatible API support

## 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/devmind-ai.git
cd devmind-ai
```

Install:

```bash
pip install -e .
```

## 🤖 Configure AI

Start Ollama and download a coding model:

```bash
ollama pull qwen2.5-coder:7b
```

Configure:

```bash
export DEVMIND_BASE_URL=http://localhost:11434/v1
export DEVMIND_MODEL=qwen2.5-coder:7b
```

## 💻 Usage

Analyze a project:

```bash
devmind analyze ./my-project
```

Generate documentation:

```bash
devmind docs ./my-project --output README.generated.md
```

Generate test suggestions:

```bash
devmind tests ./my-project
```

Review architecture:

```bash
devmind architecture ./my-project
```

Explain an error:

```bash
devmind explain ./my-project \
  --input "Paste your traceback here"
```

## 🔐 Privacy

Local models can process code without sending
it to an external AI provider.

Remote providers may receive source code.
Review your configuration before use.

## 🛣️ Roadmap

- [x] Initial CLI
- [x] Project scanner
- [x] AI provider integration
- [x] Code analysis
- [x] Documentation generation
- [ ] Web dashboard
- [ ] VS Code extension
- [ ] Multiple AI providers
- [ ] GitHub integration
- [ ] RAG-based code search
- [ ] Automated test execution

## 🤝 Contributing

Contributions are welcome!

## 📄 License

MIT License

