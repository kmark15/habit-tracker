import { useGetTodayHabitsQuery, useToggleHabitMutation } from "@/services/dashboardApi";
import { CheckCircle2, Circle, Star, Loader2 } from "lucide-react";

const TodayHabits = () => {
  const { data: todayHabits, isLoading, error, refetch } = useGetTodayHabitsQuery();
  const [toggleHabit, { isLoading: isToggling }] = useToggleHabitMutation();

  const handleToggle = async (habitId: number) => {
    const today = new Date().toISOString().split("T")[0];
    try {
      await toggleHabit({ habitId, date: today }).unwrap();
      // Refetch all related data
      refetch();
    } catch (err) {
      console.error("Failed to toggle habit:", err);
    }
  };

  if (isLoading) {
    return (
      <div>
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 size={18} className="text-[var(--text-secondary)]" />
          <h2 className="text-lg font-semibold text-foreground">Today's Habits</h2>
        </div>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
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
      <div className="text-sm text-[var(--text-muted)]">
        Failed to load today's habits
      </div>
    );
  }

  if (todayHabits.length === 0) {
    return (
      <div className="text-center py-8">
        <CheckCircle2 size={48} className="mx-auto text-[var(--text-muted)]" />
        <p className="mt-3 text-[var(--text-secondary)]">No habits for today</p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">Add habits from Habit Management</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <CheckCircle2 size={18} className="text-[var(--text-secondary)]" />
        <h2 className="text-lg font-semibold text-foreground">Today's Habits</h2>
      </div>

      <div className="space-y-2">
        {todayHabits.map((habit) => (
          <button
            key={habit.habitId}
            onClick={() => handleToggle(habit.habitId)}
            disabled={isToggling}
            className={`
              w-full flex items-center gap-3 p-3 rounded-lg border transition-all duration-150
              ${habit.isCompleted
                ? "bg-green-500/10 border-green-500/30"
                : "bg-[var(--surface)] border-[var(--border)] hover:bg-[var(--surface-hover)]"
              }
              ${isToggling ? "opacity-50 cursor-wait" : "cursor-pointer"}
            `}
          >
            <div className="relative flex-shrink-0">
              {habit.isCompleted ? (
                <CheckCircle2 size={22} className="text-green-500" />
              ) : (
                <Circle size={22} className={`
                  text-[var(--text-secondary)]
                  ${habit.isMandatory ? "text-amber-500" : ""}
                `} />
              )}
              {habit.isMandatory && (
                <Star
                  size={10}
                  className="absolute -top-1 -right-1 text-amber-500 fill-amber-500"
                />
              )}
            </div>

            <div className="flex-1 text-left min-w-0">
              <p className={`
                font-medium truncate
                ${habit.isCompleted ? "text-green-600 dark:text-green-400" : "text-[var(--text-primary)]"}
              `}>
                {habit.title}
              </p>
              {habit.isMandatory && (
                <span className="text-xs text-amber-500 font-medium">Mandatory for streak</span>
              )}
            </div>

            {isToggling && (
              <Loader2 size={18} className="text-[var(--primary)] animate-spin" />
            )}
          </button>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-3 border-t border-[var(--border)]">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-secondary)]">
            {todayHabits.filter((h) => h.isCompleted).length} / {todayHabits.length} completed
          </span>
          <span className="text-[var(--primary)] font-medium">
            {todayHabits.filter((h) => h.isMandatory && h.isCompleted).length} / {todayHabits.filter((h) => h.isMandatory).length} mandatory
          </span>
        </div>
      </div>
    </div>
  );
};

export default TodayHabits;