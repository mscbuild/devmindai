
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function SettingsPage() {
  const [provider, setProvider] = useState("ollama");
  const [baseUrl, setBaseUrl] = useState(
    "http://localhost:11434/v1"
  );
  const [model, setModel] = useState("qwen2.5-coder:7b");
  const [apiKey, setApiKey] = useState("local");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch(`${API}/api/settings`)
      .then((r) => r.json())
      .then((data) => {
        setProvider(data.provider);
        setBaseUrl(data.base_url);
        setModel(data.model);
      })
      .catch(() => setStatus("Cannot load settings"));
  }, []);

  async function save() {
    setStatus("Saving...");

    try {
      const response = await fetch(`${API}/api/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          base_url: baseUrl,
          model,
          api_key: apiKey,
        }),
      });

      if (!response.ok) throw new Error("Save failed");

      setStatus("Settings saved successfully.");
    } catch {
      setStatus("Could not save settings.");
    }
  }

  async function test() {
    setStatus("Testing AI connection...");

    try {
      const response = await fetch(`${API}/api/settings/test`, {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.detail);

      setStatus(data.response);
    } catch (e) {
      setStatus(
        e instanceof Error ? e.message : "Connection failed"
      );
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <Header
          title="Settings"
          subtitle="Configure your AI engine"
        />

        <div className="content">
          <section className="settings-card">
            <h2>AI Provider</h2>
            <p className="muted">
              Select the engine used for code analysis.
            </p>

            <div className="form-field">
              <label>Provider</label>
              <select
                value={provider}
                onChange={(e) => {
                  const value = e.target.value;
                  setProvider(value);
                  if (value === "ollama") {
                    setBaseUrl("http://localhost:11434/v1");
                  }
                }}
              >
                <option value="ollama">Ollama — Local AI</option>
                <option value="openai-compatible">
                  OpenAI-compatible API
                </option>
              </select>
            </div>

            <div className="form-field">
              <label>API Base URL</label>
              <input
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Model</label>
              <input
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="qwen2.5-coder:7b"
              />
            </div>

            <div className="form-field">
              <label>API Key</label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                autoComplete="new-password"
              />
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="primary-button" onClick={save}>
                Save Settings
              </button>
              <button className="secondary-button" onClick={test}>
                Test Connection
              </button>
            </div>

            {status && <p className="muted">{status}</p>}
          </section>
        </div>
      </main>
    </div>
  );
}
