import {
  Flame,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  CheckSquare,
} from "lucide-react";

import StatCard from "./StatCard";
import WeeklyProgress from "./WeeklyProgress";
import TodayHabits from "./TodayHabits";
import WeekProductivity from "./WeekProductivity";
import Motivation from "./Motivation";
import { useGetDashboardQuery } from "@/services/dashboardApi";

const Dashboard = () => {
  const { data: dashboard, isLoading, error } = useGetDashboardQuery();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div>
          <div className="h-8 w-48 bg-[var(--surface)] rounded" />
          <div className="mt-2 h-4 w-64 bg-[var(--surface)] rounded" />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="glass-card p-6 h-24" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5 h-64" />
          <div className="rounded-xl border border-border bg-card p-5 h-64" />
        </div>
        <div className="rounded-xl border border-border bg-card p-5 h-80" />
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Good Morning 👋</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Keep going! consistency is the key to success.
          </p>
        </div>
        <div className="text-center py-12 text-[var(--text-muted)]">
          Failed to load dashboard data
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Good Morning 👋
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Keep going! consistency is the key to success.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Streak"
          value={dashboard.streak}
          description="Day Streak"
          icon={<Flame size={18} />}
        />

        <StatCard
          title="Active Days"
          value={dashboard.activeDays}
          description="Active Days"
          icon={<CalendarDays size={18} />}
        />

        <StatCard
          title="Consistency"
          value={`${dashboard.consistency}%`}
          description="Consistency"
          icon={<ChartNoAxesColumnIncreasing size={18} />}
        />

        <StatCard
          title="Completed Today"
          value={`${dashboard.completedToday} / ${dashboard.totalHabits}`}
          description="Habits completed"
          icon={<CheckSquare size={18} />}
        />
      </div>

      {/* Weekly + Today's Habits */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <WeeklyProgress />
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <TodayHabits />
        </div>
      </div>

      {/* Week Productivity + Motivation */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <WeekProductivity />
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <Motivation />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
