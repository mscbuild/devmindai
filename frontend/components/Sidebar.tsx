"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  FolderGit2,
  LayoutDashboard,
  Settings,
  Sparkles,
  Code2,
} from "lucide-react";

const links = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderGit2 },
  { href: "/analysis", label: "AI Analysis", icon: Sparkles },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/" className="brand">
        <div className="brand-icon">
          <Code2 size={22} />
        </div>
        <div>
          <strong>DevMind AI</strong>
          <small>Developer intelligence</small>
        </div>
      </Link>

      <div className="nav-label">WORKSPACE</div>

      <nav className="nav-list">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`nav-item ${
              pathname === href ? "active" : ""
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="connection">
          <span className="online-dot" />
          AI workspace
          <span className="connection-status">READY</span>
        </div>
        <div className="version">DEVMIND AI · VERSION 2.0</div>
      </div>
    </aside>
  );
}
