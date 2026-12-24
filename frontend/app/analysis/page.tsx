
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import AnalysisPanel from "@/components/AnalysisPanel";
import { api, type Project } from "@/lib/api";

function AnalysisContent() {
  const params = useSearchParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState(
    params.get("project") || ""
  );

  useEffect(() => {
    api.projects().then((items) => {
      setProjects(items);
      if (!params.get("project") && items.length) {
        setProjectId(items[0].id);
      }
    });
  }, [params]);

  return (
    <div className="content">
      <section className="section-card">
        <h2>Select a project</h2>
        <div className="form-field">
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
          >
            <option value="">Choose project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {projectId ? (
        <AnalysisPanel projectId={projectId} />
      ) : (
        <div className="empty-state">
          Import a project before starting AI analysis.
        </div>
      )}
    </div>
  );
}

export default function AnalysisPage() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <Header
          title="AI Analysis"
          subtitle="Understand your codebase with AI"
        />
        <Suspense fallback={<div className="content">Loading...</div>}>
          <AnalysisContent />
        </Suspense>
      </main>
    </div>
  );
}
