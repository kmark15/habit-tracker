import {
  Home,
  ListChecks,
  CalendarDays,
  ChartNoAxesColumn,
  Lightbulb,
  Sparkles,
  Settings,
  UserRound,
} from "lucide-react";
import { NavLink } from "react-router-dom";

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
  `flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 ${
    isActive
      ? "bg-primary text-white"
      : "text-slate-400 hover:bg-slate-800 hover:text-white"
  }`;

const sidebarTooltip = (name: string) => (
  <span
    className="
      absolute left-14 z-50
      hidden group-hover:block
      whitespace-nowrap
      rounded-md
      bg-slate-800
      px-2 py-1
      text-xs text-white
      shadow-lg
    "
  >
    {name}
  </span>
);

const Sidebar = () => {
  return (
    <aside className="flex h-screen w-16 flex-col items-center border-r border-slate-800 bg-slate-950 py-4">
      {/* Logo */}
      <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
        <Sparkles size={20} className="text-white" />
      </div>

      {/* Main Navigation */}
      <nav className="flex flex-1 flex-col items-center gap-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.path} className="group relative">
              <NavLink to={item.path} className={navLinkClass}>
                <Icon size={20} />
              </NavLink>

              {sidebarTooltip(item.name)}
            </div>
          );
        })}

        {/* Divider */}
        <div className="my-2 h-px w-8 bg-slate-800" />

        {bottomMenuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.path} className="group relative">
              <NavLink to={item.path} className={navLinkClass}>
                <Icon size={20} />
              </NavLink>

              {sidebarTooltip(item.name)}
            </div>
          );
        })}
      </nav>

      {/* Profile */}
      <div className="group relative">
        <NavLink to="/profile" className={navLinkClass}>
          <UserRound size={20} />
        </NavLink>

        {sidebarTooltip("Profile")}
      </div>
    </aside>
  );
};

export default Sidebar;
