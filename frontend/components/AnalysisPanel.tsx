"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { api, type Report } from "@/lib/api";
import { Sparkles, LoaderCircle, Copy } from "lucide-react";

const tasks = [
  { id: "analyze", label: "Code Analysis" },
  { id: "docs", label: "Documentation" },
  { id: "tests", label: "Test Generator" },
  { id: "architecture", label: "Architecture Review" },
];

export default function AnalysisPanel({
  projectId,
}: {
  projectId: string;
}) {
  const [task, setTask] = useState("analyze");
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function run() {
    setLoading(true);
    setError("");
    setReport(null);

    try {
      const result = await api.analyze(projectId, task);
      setReport(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    if (report) {
      await navigator.clipboard.writeText(report.content);
    }
  }

  return (
    <section className="analysis-panel">
      <div className="panel-heading">
        <div>
          <h2><Sparkles size={19} /> AI Analysis</h2>
          <p>Understand and improve your software.</p>
        </div>
      </div>

      <div className="task-grid">
        {tasks.map((item) => (
          <button
            key={item.id}
            onClick={() => setTask(item.id)}
            className={`task-button ${
              task === item.id ? "selected" : ""
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        className="primary-button"
        onClick={run}
        disabled={loading}
      >
        {loading ? (
          <><LoaderCircle className="spin" size={17} /> Analyzing...</>
        ) : (
          <><Sparkles size={17} /> Run AI Analysis</>
        )}
      </button>

      {error && <div className="error-box">{error}</div>}

      {report && (
        <div className="report-box">
          <div className="report-header">
            <strong>Analysis Report</strong>
            <button className="icon-button" onClick={copy}>
              <Copy size={16} />
            </button>
          </div>
          <article className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {report.content}
            </ReactMarkdown>
          </article>
        </div>
      )}
    </section>
  );
}
