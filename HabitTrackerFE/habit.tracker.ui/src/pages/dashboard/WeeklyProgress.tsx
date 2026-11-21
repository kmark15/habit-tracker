import { useGetWeekStatusQuery } from "@/services/dashboardApi";
import { Calendar } from "lucide-react";
import { format } from "date-fns";

const WeeklyProgress = () => {
  const { data: weekStatus, isLoading, error } = useGetWeekStatusQuery();

  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-[var(--text-secondary)]" />
          <h2 className="text-lg font-semibold text-foreground">Weekly Progress</h2>
        </div>
        <div className="flex items-center justify-center gap-2">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="w-10 h-10 rounded-lg bg-[var(--surface)] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !weekStatus || !Array.isArray(weekStatus)) {
    return (
      <div className="text-sm text-[var(--text-muted)]">
        Failed to load weekly progress
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    const normalizedStatus = status.toLowerCase();
    switch (normalizedStatus) {
      case "success":
        return "bg-green-500";
      case "fail":
        return "bg-red-500";
      default:
        return "bg-[var(--border)]";
    }
  };

  const getStatusLabel = (status: string) => {
    const normalizedStatus = status.toLowerCase();
    switch (normalizedStatus) {
      case "success":
        return "All mandatory completed";
      case "fail":
        return "Missed mandatory habits";
      default:
        return "No activity";
    }
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Calendar size={18} className="text-[var(--text-secondary)]" />
        <h2 className="text-lg font-semibold text-foreground">Weekly Progress</h2>
      </div>

      <div className="flex items-end justify-center gap-2 h-24">
        {weekStatus.map((day) => (
          <div key={day.date} className="flex flex-col items-center gap-1.5">
            <div
              className={`
                w-10 h-10 rounded-lg flex items-center justify-center
                transition-all duration-200 hover:scale-110
                ${getStatusColor(day.status)}
              `}
              title={`${format(new Date(day.date), "EEE, MMM d")}: ${getStatusLabel(day.status)}`}
            >
              {day.status === "success" && (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
              {day.status === "fail" && (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </div>
            <span className="text-xs text-[var(--text-secondary)]">
              {format(new Date(day.date), "EEE")}
            </span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-4 text-xs text-[var(--text-secondary)]">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span>Success</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span>Fail</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-[var(--border)]" />
          <span>None</span>
        </div>
      </div>
    </div>
  );
};

export default WeeklyProgress;