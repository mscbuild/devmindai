const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface Project {
  id: string;
  name: string;
  path?: string;
  source: string;
  created_at?: string;
}

export interface Report {
  id: string;
  task: string;
  content: string;
  created_at?: string;
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.detail || `API error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  projects: () =>
    request<Project[]>("/api/projects"),

  importGithub: (url: string) =>
    request<Project>("/api/projects/github", {
      method: "POST",
      body: JSON.stringify({ url }),
    }),

  upload: (file: File) => {
    const form = new FormData();
    form.append("file", file);

    return request<Project>("/api/projects/upload", {
      method: "POST",
      body: form,
    });
  },

  analyze: (project_id: string, task: string) =>
    request<Report>("/api/analysis", {
      method: "POST",
      body: JSON.stringify({ project_id, task }),
    }),

  explain: (project_id: string, error: string) =>
    request<{ content: string }>("/api/explain", {
      method: "POST",
      body: JSON.stringify({ project_id, error }),
    }),

  reports: (projectId: string) =>
    request<Report[]>(`/api/reports/${projectId}`),

  settings: () =>
    request<{
      provider: string;
      base_url: string;
      model: string;
    }>("/api/settings"),
};
