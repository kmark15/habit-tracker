import { useGetTodayHabitsQuery, useToggleHabitMutation } from "@/services/dashboardApi";
import { Check, Star, Loader2, ListChecks, Plus, PartyPopper } from "lucide-react";
import { Link } from "react-router-dom";
import { Progress } from "@/components/ui/progress";

// ── Purple checkbox ──────────────────────────────────────────────────────────
const HabitCheckbox = ({ checked, mandatory }: { checked: boolean; mandatory: boolean }) => (
  <div className="relative flex-shrink-0">
    <div
      className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-all duration-200
        ${checked
          ? "bg-[var(--primary)] border-[var(--primary)] shadow-sm shadow-[var(--primary)]/30"
          : "border-[var(--border)] bg-transparent group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)]/5"
        }`}
    >
      {checked && <Check size={13} className="text-white stroke-[3]" />}
    </div>
    {mandatory && (
      <Star size={10} className="absolute -top-1.5 -right-1.5 text-amber-500 fill-amber-500" />
    )}
  </div>
);

// ── Page ─────────────────────────────────────────────────────────────────────
const TodayPage = () => {
  const { data: habits, isLoading, error, refetch } = useGetTodayHabitsQuery();
  const [toggleHabit, { isLoading: isToggling }] = useToggleHabitMutation();

  const today = new Date();
  const dateLabel = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const handleToggle = async (habitId: number) => {
    const dateStr = today.toISOString().split("T")[0];
    try {
      await toggleHabit({ habitId, date: dateStr }).unwrap();
      refetch();
    } catch {
      console.error("Failed to toggle habit");
    }
  };

  // ── Loading ──────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex items-start justify-between">
          <div>
            <div className="h-8 w-32 bg-[var(--surface)] rounded" />
            <div className="mt-2 h-4 w-56 bg-[var(--surface)] rounded" />
          </div>
          <div className="h-9 w-28 bg-[var(--surface)] rounded-lg" />
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 h-24" />
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-14 bg-[var(--surface)] rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  // ── Error ────────────────────────────────────────────────────────────────
  if (error || !habits || !Array.isArray(habits)) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-foreground flex items-center gap-2">
          <ListChecks size={24} className="text-[var(--primary)]" /> Today
        </h1>
        <p className="text-sm text-[var(--text-muted)]">Failed to load habits. Please refresh.</p>
      </div>
    );
  }

  const pending = habits.filter((h) => !h.isCompleted);
  const completed = habits.filter((h) => h.isCompleted);
  const total = habits.length;
  const progressPct = total > 0 ? Math.round((completed.length / total) * 100) : 0;
  const mandatoryTotal = habits.filter((h) => h.isMandatory).length;
  const mandatoryDone = habits.filter((h) => h.isMandatory && h.isCompleted).length;
  const allDone = pending.length === 0 && total > 0;

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground flex items-center gap-2">
            <ListChecks size={24} className="text-[var(--primary)]" />
            Today
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {dateLabel} · Let's complete your habits!
          </p>
        </div>

        <Link
          to="/habits"
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-sm font-medium hover:bg-[var(--primary-hover)] transition-colors"
        >
          <Plus size={16} />
          Add Habit
        </Link>
      </div>

      {/* ── Progress card ── */}
      {total > 0 && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-[var(--text-secondary)]">Progress</p>
              <p className="text-2xl font-bold text-foreground">
                {completed.length}
                <span className="text-base font-normal text-[var(--text-muted)]">/{total} Completed</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-[var(--primary)]">{progressPct}%</p>
              {mandatoryTotal > 0 && (
                <p className="text-xs text-amber-500 mt-0.5">
                  {mandatoryDone}/{mandatoryTotal} mandatory
                </p>
              )}
            </div>
          </div>
          <Progress value={progressPct} className="h-2.5 bg-[var(--surface)]" />
        </div>
      )}

      {/* ── All done ── */}
      {allDone && (
        <div className="rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/5 p-6 text-center">
          <PartyPopper size={40} className="mx-auto text-[var(--primary)] mb-3" />
          <p className="text-lg font-semibold text-[var(--text-primary)]">All done for today!</p>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            You completed all {total} habits. Keep the streak alive!
          </p>
        </div>
      )}

      {/* ── Empty state ── */}
      {total === 0 && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-10 text-center">
          <div className="w-16 h-16 rounded-full border-2 border-[var(--border)] flex items-center justify-center mx-auto mb-4">
            <ListChecks size={28} className="text-[var(--text-muted)]" />
          </div>
          <p className="text-[var(--text-primary)] font-semibold">No habits yet</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Create your first habit to start tracking your progress
          </p>
          <Link
            to="/habits"
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-sm font-medium hover:bg-[var(--primary-hover)] transition-colors"
          >
            <Plus size={16} />
            Add your first habit
          </Link>
        </div>
      )}

      {/* ── Pending habits ── */}
      {pending.length > 0 && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <h2 className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-widest mb-3">
            Pending · {pending.length}
          </h2>
          <div className="space-y-2">
            {pending.map((habit) => (
              <button
                key={habit.habitId}
                onClick={() => handleToggle(habit.habitId)}
                disabled={isToggling}
                className={`group w-full flex items-center gap-4 p-3.5 rounded-lg border transition-all duration-150 text-left
                  bg-[var(--surface)] border-[var(--border)]
                  hover:border-[var(--primary)]/40 hover:bg-[var(--primary)]/5
                  ${isToggling ? "cursor-wait opacity-70" : "cursor-pointer"}
                `}
              >
                <HabitCheckbox checked={false} mandatory={habit.isMandatory} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">{habit.title}</p>
                  {habit.isMandatory && (
                    <span className="text-[10px] text-amber-500 font-medium">Mandatory · affects streak</span>
                  )}
                </div>
                {isToggling ? (
                  <Loader2 size={16} className="text-[var(--primary)] animate-spin flex-shrink-0" />
                ) : (
                  <span className="text-[10px] text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    Mark done
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Completed habits ── */}
      {completed.length > 0 && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <h2 className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-widest mb-3">
            Completed · {completed.length}
          </h2>
          <div className="space-y-2">
            {completed.map((habit) => (
              <button
                key={habit.habitId}
                onClick={() => handleToggle(habit.habitId)}
                disabled={isToggling}
                className={`group w-full flex items-center gap-4 p-3.5 rounded-lg border transition-all duration-150 text-left
                  bg-[var(--primary)]/5 border-[var(--primary)]/15 opacity-80
                  hover:opacity-100 hover:border-[var(--primary)]/30
                  ${isToggling ? "cursor-wait" : "cursor-pointer"}
                `}
              >
                <HabitCheckbox checked={true} mandatory={habit.isMandatory} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text-muted)] line-through truncate">
                    {habit.title}
                  </p>
                </div>
                {isToggling && (
                  <Loader2 size={16} className="text-[var(--primary)] animate-spin flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TodayPage;
