
"use client";

import { useEffect, useState } from "react";
import { Github, Upload, FolderGit2, LoaderCircle } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import { api, type Project } from "@/lib/api";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function refresh() {
    setProjects(await api.projects());
  }

  useEffect(() => {
    refresh().catch(() => setError("Cannot connect to backend"));
  }, []);

  async function importGithub() {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      await api.importGithub(url);
      setUrl("");
      await refresh();
      setMessage("GitHub repository imported successfully.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Import failed");
    } finally {
      setLoading(false);
    }
  }

  async function uploadZip(file?: File) {
    if (!file) return;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      await api.upload(file);
      await refresh();
      setMessage("Project uploaded successfully.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <Header
          title="Projects"
          subtitle="Manage and analyze your repositories"
        />

        <div className="content">
          <section className="section-card">
            <h2>Import from GitHub</h2>
            <p className="muted">
              Import a public GitHub repository.
            </p>

            <div className="form-field">
              <label>Repository URL</label>
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://github.com/owner/repository"
              />
            </div>

            <button
              className="primary-button"
              onClick={importGithub}
              disabled={loading || !url.trim()}
            >
              {loading ? (
                <LoaderCircle className="spin" size={16} />
              ) : (
                <Github size={17} />
              )}
              Import Repository
            </button>
          </section>

          <section className="section-card" style={{ marginTop: 16 }}>
            <h2>Upload Project</h2>
            <p className="muted">
              Upload a ZIP archive up to 50 MB.
            </p>

            <label className="secondary-button"
              style={{ display: "inline-flex", gap: 9 }}>
              <Upload size={16} />
              Select ZIP archive
              <input
                hidden
                type="file"
                accept=".zip,application/zip"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  void uploadZip(file);
                  e.currentTarget.value = "";
                }}
              />
            </label>
          </section>

          {message && <div className="connection" style={{ marginTop: 15 }}>
            {message}
          </div>}

          {error && <div className="error-box">{error}</div>}

          <div className="section-heading">
            <h2>All Projects ({projects.length})</h2>
          </div>

          {projects.length ? (
            <div className="projects-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FolderGit2 size={30} />
              <p>Your workspace is waiting for its first project.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
