import { Bell, Search, Command } from "lucide-react";

export default function Header({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={16} />
          <span>Search workspace</span>
          <kbd><Command size={11} /> K</kbd>
        </div>
        <button className="icon-button" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <div className="avatar">D</div>
      </div>
    </header>
  );
}
