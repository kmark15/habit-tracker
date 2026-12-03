import { useGetTodayHabitsQuery, useToggleHabitMutation } from "@/services/dashboardApi";
import { CheckCircle2, Check, Loader2, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const DASHBOARD_CAP = 6;

const HabitCheckbox = ({ checked }: { checked: boolean }) => (
  <div
    className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all flex-shrink-0
      ${checked
        ? "bg-[var(--primary)] border-[var(--primary)]"
        : "border-[var(--border)] bg-transparent group-hover:border-[var(--primary)]"
      }`}
  >
    {checked && <Check size={11} className="text-white stroke-[3]" />}
  </div>
);

const TodayHabits = () => {
  const { data: todayHabits, isLoading, error, refetch } = useGetTodayHabitsQuery();
  const [toggleHabit, { isLoading: isToggling }] = useToggleHabitMutation();

  const handleToggle = async (habitId: number) => {
    const today = new Date().toISOString().split("T")[0];
    try {
      await toggleHabit({ habitId, date: today }).unwrap();
      refetch();
    } catch (err) {
      console.error("Failed to toggle habit:", err);
    }
  };

  if (isLoading) {
    return (
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-[var(--text-secondary)]" />
            <h2 className="text-lg font-semibold text-foreground">Today's Habits</h2>
          </div>
        </div>
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-[var(--surface)] rounded-lg animate-pulse">
              <div className="w-5 h-5 rounded border-2 border-[var(--border)]" />
              <div className="flex-1">
                <div className="h-4 w-3/4 bg-[var(--border)] rounded" />
                <div className="mt-1 h-3 w-1/4 bg-[var(--border)] rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !todayHabits || !Array.isArray(todayHabits)) {
    return (
      <div className="text-sm text-[var(--text-muted)]">Failed to load today's habits</div>
    );
  }

  if (todayHabits.length === 0) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-[var(--text-secondary)]" />
            <h2 className="text-lg font-semibold text-foreground">Today's Habits</h2>
          </div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center py-8 text-center">
          <div className="w-12 h-12 rounded-full border-2 border-[var(--border)] flex items-center justify-center mb-3">
            <CheckCircle2 size={24} className="text-[var(--text-muted)]" />
          </div>
          <p className="text-[var(--text-secondary)] font-medium">No habits for today</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Add habits from Habit Management</p>
          <Link
            to="/today-habits"
            className="mt-4 text-xs text-[var(--primary)] hover:underline flex items-center gap-1"
          >
            Go to Habit Management <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    );
  }

  // Sort: pending first, completed last
  const sorted = [...todayHabits].sort((a, b) => Number(a.isCompleted) - Number(b.isCompleted));
  const pending = sorted.filter((h) => !h.isCompleted);
  const completed = sorted.filter((h) => h.isCompleted);
  const visible = sorted.slice(0, DASHBOARD_CAP);
  const morePending = Math.max(0, pending.length - visible.filter((h) => !h.isCompleted).length);
  const allDone = pending.length === 0;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={18} className="text-[var(--text-secondary)]" />
          <h2 className="text-lg font-semibold text-foreground">Today's Habits</h2>
        </div>
        <Link
          to="/today-habits"
          className="flex items-center gap-1 text-xs text-[var(--primary)] hover:underline"
        >
          View all <ArrowRight size={12} />
        </Link>
      </div>

      {/* All done state */}
      {allDone ? (
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-3">
            <Check size={24} className="text-[var(--primary)]" />
          </div>
          <p className="text-[var(--text-primary)] font-semibold">All done for today!</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Great job keeping your streak alive</p>
        </div>
      ) : (
        <>
          {/* Habit list — capped + scrollable */}
          <div className="max-h-[300px] overflow-y-auto space-y-2 pr-1 scrollbar-thin">
            {visible.map((habit) => (
              <button
                key={habit.habitId}
                onClick={() => handleToggle(habit.habitId)}
                disabled={isToggling}
                className={`group w-full flex items-center gap-3 p-3 rounded-lg border transition-all duration-150 text-left
                  ${habit.isCompleted
                    ? "bg-[var(--primary)]/5 border-[var(--primary)]/20 opacity-70"
                    : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--primary)]/40 hover:bg-[var(--surface-hover)]"
                  }
                  ${isToggling ? "cursor-wait" : "cursor-pointer"}
                `}
              >
                <div className="relative flex-shrink-0">
                  <HabitCheckbox checked={habit.isCompleted} />
                  {habit.isMandatory && (
                    <Star
                      size={9}
                      className="absolute -top-1.5 -right-1.5 text-amber-500 fill-amber-500"
                    />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate
                    ${habit.isCompleted
                      ? "line-through text-[var(--text-muted)]"
                      : "text-[var(--text-primary)]"
                    }`}
                  >
                    {habit.title}
                  </p>
                  {habit.isMandatory && (
                    <span className="text-[10px] text-amber-500 font-medium">Mandatory</span>
                  )}
                </div>

                {isToggling && (
                  <Loader2 size={14} className="text-[var(--primary)] animate-spin flex-shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs">
            <span className="text-[var(--text-secondary)]">
              {completed.length} / {todayHabits.length} completed
              {morePending > 0 && (
                <span className="ml-2 text-amber-500 font-medium">· {morePending} more pending</span>
              )}
            </span>
            <span className="text-[var(--primary)] font-medium">
              {todayHabits.filter((h) => h.isMandatory && h.isCompleted).length}
              /{todayHabits.filter((h) => h.isMandatory).length} mandatory
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default TodayHabits;
