import { useGetWeekProductivityQuery } from "@/services/dashboardApi";
import { CheckCircle2, XCircle, Clock, TrendingUp } from "lucide-react";

const WeekProductivity = () => {
  const { data: productivity, isLoading, error } = useGetWeekProductivityQuery();

  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <TrendingUp size={18} className="text-[var(--text-secondary)]" />
          <h2 className="text-lg font-semibold text-foreground">This Week</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="glass-card p-4 animate-pulse">
              <div className="h-8 w-16 bg-[var(--surface)] rounded" />
              <div className="mt-2 h-4 w-24 bg-[var(--surface)] rounded" />
            </div>
          ))}
        </div>
        <div className="mt-4 h-6 w-3/4 bg-[var(--surface)] rounded animate-pulse" />
      </div>
    );
  }

  if (error || !productivity) {
    return (
      <div className="text-sm text-[var(--text-muted)]">
        Failed to load week productivity
      </div>
    );
  }

  const getProgressColor = (rate: number) => {
    if (rate >= 80) return "bg-green-500";
    if (rate >= 50) return "bg-amber-500";
    return "bg-red-500";
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={18} className="text-[var(--text-secondary)]" />
        <h2 className="text-lg font-semibold text-foreground">This Week</h2>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="glass-card p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <CheckCircle2 size={16} className="text-green-500" />
            <span className="text-sm font-medium text-[var(--text-secondary)]">Completed</span>
          </div>
          <div className="text-2xl font-bold text-green-500">{productivity.completed}</div>
        </div>

        <div className="glass-card p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <XCircle size={16} className="text-red-500" />
            <span className="text-sm font-medium text-[var(--text-secondary)]">Missed</span>
          </div>
          <div className="text-2xl font-bold text-red-500">{productivity.missed}</div>
        </div>

        <div className="glass-card p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Clock size={16} className="text-amber-500" />
            <span className="text-sm font-medium text-[var(--text-secondary)]">Pending</span>
          </div>
          <div className="text-2xl font-bold text-amber-500">{productivity.pending}</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Weekly Completion Rate</span>
          <span className="font-semibold text-[var(--text-primary)]">{productivity.completionRate}%</span>
        </div>
        <div className="h-3 bg-[var(--border)] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getProgressColor(productivity.completionRate)}`}
            style={{ width: `${productivity.completionRate}%` }}
          />
        </div>
        <p className="text-xs text-[var(--text-muted)] text-center">
          {productivity.completed} of {productivity.total} habits completed this week
        </p>
      </div>
    </div>
  );
};

export default WeekProductivity;