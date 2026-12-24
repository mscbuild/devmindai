import Link from "next/link";
import { FolderGit2, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/api";

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <div className="project-card">
      <div className="project-card-top">
        <div className="project-icon">
          <FolderGit2 size={21} />
        </div>
        <span className="source-tag">{project.source}</span>
      </div>

      <h3>{project.name}</h3>
      <p>Added {project.created_at
        ? new Date(project.created_at).toLocaleDateString()
        : "recently"}</p>

      <Link
        href={`/analysis?project=${encodeURIComponent(project.id)}`}
        className="project-link"
      >
        Analyze project <ArrowUpRight size={15} />
      </Link>
    </div>
  );
}
