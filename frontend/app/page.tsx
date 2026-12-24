
"use client";

import { useEffect, useState } from "react";
import {
  FolderGit2, Activity, Sparkles, FileText,
  ArrowRight, Code2
} from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import ProjectCard from "@/components/ProjectCard";
import { api, type Project } from "@/lib/api";
import Link from "next/link";

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.projects()
      .then(setProjects)
      .catch(() => setError("Backend unavailable. Start FastAPI."));
  }, []);

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-area">
        <Header
          title="Overview"
          subtitle="Your AI development workspace"
        />

        <div className="content">
          <section className="welcome-banner">
            <div className="eyebrow">AI ENGINEERING PLATFORM</div>
            <h2>Build better software with AI intelligence.</h2>
            <p>
              Analyze repositories, understand architecture,
              generate documentation and improve your code.
            </p>
            <Link href="/projects" className="primary-button">
              Explore Projects <ArrowRight size={16} />
            </Link>
          </section>

          <div className="stats-grid">
            <StatCard
              title="Total Projects"
              value={String(projects.length)}
              description="Imported repositories"
              icon={FolderGit2}
              color="#a98aff"
            />
            <StatCard
              title="AI Engine"
              value="Ready"
              description="Connection configured"
              icon={Sparkles}
              color="#54c8e8"
            />
            <StatCard
              title="Code Intelligence"
              value="Active"
              description="Project scanning enabled"
              icon={Code2}
              color="#51d6a5"
            />
            <StatCard
              title="Workspace"
              value="2.0"
              description="DevMind AI version"
              icon={Activity}
              color="#f0bd68"
            />
          </div>

          <div className="section-heading">
            <div>
              <h2>Recent Projects</h2>
              <p>Your imported repositories</p>
            </div>
            <Link href="/projects" className="project-link">
              View all <ArrowRight size={15} />
            </Link>
          </div>

          {error && <div className="error-box">{error}</div>}

          {projects.length > 0 ? (
            <div className="projects-grid">
              {projects.slice(0, 3).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FileText size={30} />
              <p>No projects yet. Import your first repository.</p>
              <Link href="/projects" className="primary-button">
                Add Project
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
