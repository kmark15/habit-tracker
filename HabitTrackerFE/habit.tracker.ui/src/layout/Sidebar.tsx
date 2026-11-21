import {
  Home,
  ListChecks,
  CalendarDays,
  ChartNoAxesColumn,
  Lightbulb,
  Sparkles,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "@/assets/HabitTracker_icon_transparent.png";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: Home,
  },
  {
    name: "Today Habits",
    path: "/today-habits",
    icon: ListChecks,
  },
  {
    name: "Habit Management",
    path: "/habits",
    icon: ChartNoAxesColumn,
  },
  {
    name: "Monthly Heatmap",
    path: "/heatmap",
    icon: CalendarDays,
  },
  {
    name: "AI Insights",
    path: "/ai-insights",
    icon: Lightbulb,
  },
  {
    name: "AI Suggestions",
    path: "/ai-suggestions",
    icon: Sparkles,
  },
];

const bottomMenuItems = [
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-center w-10 h-10 rounded-lg
   transition-all duration-200
   ${
     isActive
       ? "bg-[var(--primary)] text-white shadow-md ring-1 ring-[var(--primary)]"
       : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
   }`;

const sidebarTooltip = (name: string) => (
  <span
    className="
      absolute left-14 z-50
      hidden group-hover:block
      whitespace-nowrap
      rounded-md
      bg-[var(--card)]
      px-2 py-1
      text-xs
      text-[var(--text-primary)]
      border border-[var(--border)]
      shadow-lg
    "
  >
    {name}
  </span>
);

const Sidebar = () => {
  return (
    <aside
      className="
        flex h-screen w-16 flex-col items-center
        border-r border-[var(--border)]
        bg-[var(--background)]
        py-8
      "
    >
      {/* Logo */}
      <div
        className="
          mb-4 flex h-10 w-10 items-center
          justify-center rounded-lg
          bg-primary
        "
      >
        <img
          src={logo}
          width={60}
          height={60}
          alt="Habit Tracker Logo"
        />
      </div>

      {/* Main Navigation */}
      <nav className="flex flex-1 flex-col items-center gap-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.path}
              className="group relative"
            >
              <NavLink
                to={item.path}
                className={navLinkClass}
              >
                <Icon size={20} />
              </NavLink>

              {sidebarTooltip(item.name)}
            </div>
          );
        })}

        {/* Divider */}
        <div className="my-2 h-px w-8 bg-[var(--border)]" />

        {/* Bottom Navigation */}
        {bottomMenuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.path}
              className="group relative"
            >
              <NavLink
                to={item.path}
                className={navLinkClass}
              >
                <Icon size={20} />
              </NavLink>

              {sidebarTooltip(item.name)}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;