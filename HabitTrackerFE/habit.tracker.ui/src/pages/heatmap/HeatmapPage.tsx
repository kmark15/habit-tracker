import { useState } from "react";
import {
  CalendarDays, ChevronLeft, ChevronRight,
  AlertTriangle, Check, Loader2, Star, X,
} from "lucide-react";
import {
  useGetMonthlyHabitsQuery,
  useGetDashboardQuery,
  useToggleHabitMutation,
} from "@/services/dashboardApi";
import type { CalendarDayDto } from "@/services/dashboardApi";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";

// ── Purple shade by completion % ─────────────────────────────────────────────
const getTileStyle = (day: CalendarDayDto | undefined, isFuture: boolean): string => {
  if (!day || day.totalHabits === 0) {
    return isFuture
      ? "bg-[var(--surface)] border border-[var(--border)] opacity-30"
      : "bg-[var(--surface)] border border-[var(--border)]";
  }
  const pct = day.completedCount / day.totalHabits;
  if (pct === 0)   return "bg-[#1a0f3d] border border-[#2d1b6e]/40";
  if (pct <= 0.25) return "bg-[#2d1b69] border border-[#3d2585]/40";
  if (pct <= 0.50) return "bg-[#4c2d9e] border border-[#5c3bb5]/40";
  if (pct <= 0.75) return "bg-[#6b41cc] border border-[#7a52d4]/40";
  return "bg-[var(--primary)] border border-[var(--primary)]/60 shadow-sm shadow-[var(--primary)]/30";
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// ── Stat card ─────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, unit }: { label: string; value: number | string; unit?: string }) => (
  <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 text-center">
    <p className="text-xs text-[var(--text-muted)] mb-1">{label}</p>
    <p className="text-3xl font-bold text-[var(--text-primary)] leading-none">
      {value}
      {unit && <span className="text-sm font-normal text-[var(--primary)] ml-0.5">{unit}</span>}
    </p>
    {unit === "Days"   && <p className="text-[10px] text-[var(--text-muted)] mt-1">this month</p>}
    {unit === "%"      && <p className="text-[10px] text-[var(--text-muted)] mt-1">This Month</p>}
    {unit === "Habits" && <p className="text-[10px] text-[var(--text-muted)] mt-1">this month</p>}
    {unit === "Active" && <p className="text-[10px] text-[var(--text-muted)] mt-1">currently active</p>}
  </div>
);

// ── Page ─────────────────────────────────────────────────────────────────────
const HeatmapPage = () => {
  const today = new Date();
  const [year, setYear]           = useState(today.getFullYear());
  const [month, setMonth]         = useState(today.getMonth() + 1);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [selectedDayNum, setSelectedDayNum] = useState<number | null>(null);
  const [togglingHabitId, setTogglingHabitId] = useState<number | null>(null);

  const { data, isLoading, error } = useGetMonthlyHabitsQuery({ month, year });
  const { data: dashboard }        = useGetDashboardQuery();
  const [toggleHabit]              = useToggleHabitMutation();

  const prevMonth = () => {
    if (month === 1) { setMonth(12); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (month === 12) { setMonth(1); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  };
  const goToday = () => { setMonth(today.getMonth() + 1); setYear(today.getFullYear()); };

  // ── Calendar grid ────────────────────────────────────────────────────────
  const daysInMonth    = new Date(year, month, 0).getDate();
  const firstDayOfMonth = new Date(year, month - 1, 1);
  const startOffset    = (firstDayOfMonth.getDay() + 6) % 7;

  const dataByDay = new Map<number, CalendarDayDto>();
  (data ?? []).forEach((d) => {
    dataByDay.set(new Date(d.date).getDate(), d);
  });

  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const isCurrentMonth  = month === today.getMonth() + 1 && year === today.getFullYear();
  const isViewingFuture = year > today.getFullYear() || (year === today.getFullYear() && month > today.getMonth() + 1);

  const isPastDay = (dayNum: number): boolean => {
    if (year < today.getFullYear()) return true;
    if (year > today.getFullYear()) return false;
    if (month < today.getMonth() + 1) return true;
    if (month > today.getMonth() + 1) return false;
    return dayNum < today.getDate();
  };
  const isPastOrToday = (dayNum: number): boolean => {
    if (year < today.getFullYear()) return true;
    if (year > today.getFullYear()) return false;
    if (month < today.getMonth() + 1) return true;
    if (month > today.getMonth() + 1) return false;
    return dayNum <= today.getDate();
  };

  // ── Stats ────────────────────────────────────────────────────────────────
  const allDays = data ?? [];

  let consistency: number;
  if (isCurrentMonth) {
    consistency = dashboard?.consistency ?? 0;
  } else {
    const mandatoryCount     = allDays[0]?.habits.filter((h) => h.isMandatory).length ?? 0;
    const completedMandatory = allDays.reduce(
      (s, d) => s + d.habits.filter((h) => h.isMandatory && h.isCompleted).length, 0
    );
    const totalMandatoryExpected = mandatoryCount * daysInMonth;
    consistency = totalMandatoryExpected > 0
      ? Math.floor((completedMandatory * 100) / totalMandatoryExpected)
      : 0;
  }

  const totalCompleted = allDays.reduce((s, d) => s + d.completedCount, 0);
  const totalMissed    = allDays
    .filter((d) => d.totalHabits > 0 && isPastDay(new Date(d.date).getDate()))
    .reduce((s, d) => s + (d.totalHabits - d.completedCount), 0);

  let longestStreak = 0, currentStreak = 0;
  const lastCountableDay = isCurrentMonth ? today.getDate() : daysInMonth;
  for (let d = 1; d <= lastCountableDay; d++) {
    const entry = dataByDay.get(d);
    if (entry && entry.completedCount > 0) { currentStreak++; if (currentStreak > longestStreak) longestStreak = currentStreak; }
    else currentStreak = 0;
  }

  // ── Day-log sheet ────────────────────────────────────────────────────────
  // Data is derived reactively — auto-updates after each toggle + cache refetch
  const selectedDayData = selectedDayNum !== null ? dataByDay.get(selectedDayNum) : undefined;
  const selectedDateLabel = selectedDayNum !== null
    ? new Date(year, month - 1, selectedDayNum).toLocaleDateString("en-US", {
        weekday: "long", month: "long", day: "numeric", year: "numeric",
      })
    : "";
  const selectedDateStr = selectedDayNum !== null
    ? new Date(year, month - 1, selectedDayNum).toISOString().split("T")[0]
    : "";

  const handleHabitToggle = async (habitId: number) => {
    if (!selectedDateStr || togglingHabitId !== null) return;
    setTogglingHabitId(habitId);
    try {
      await toggleHabit({ habitId, date: selectedDateStr }).unwrap();
    } catch { /* silent */ }
    finally { setTogglingHabitId(null); }
  };

  // ── Loading ──────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-56 bg-[var(--surface)] rounded" />
        <div className="flex gap-6">
          <div className="flex-1 h-72 bg-[var(--surface)] rounded-2xl" />
          <div className="w-48 space-y-3">
            {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-[var(--surface)] rounded-xl" />)}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-foreground flex items-center gap-2">
          <CalendarDays size={22} className="text-[var(--primary)]" /> Monthly Heatmap
        </h1>
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 flex items-center gap-3">
          <AlertTriangle size={18} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-[var(--text-secondary)]">Failed to load heatmap data. Please refresh.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* ── Header ── */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground flex items-center gap-2">
            <CalendarDays size={22} className="text-[var(--primary)]" />
            Monthly Heatmap
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Overview of your consistency · <span className="text-[var(--primary)]">click any past day to log habits</span>
          </p>
        </div>

        {/* ── Main layout ── */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── Calendar card ── */}
          <div className="flex-1 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">

            {/* Month navigation */}
            <div className="flex items-center justify-between mb-6">
              <button onClick={prevMonth} className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors">
                <ChevronLeft size={18} />
              </button>
              <span className="text-base font-semibold text-[var(--text-primary)]">
                {MONTHS[month - 1]} {year}
              </span>
              <div className="flex items-center gap-2">
                {!isCurrentMonth && (
                  <button onClick={goToday} className="px-3 py-1 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] transition-colors">
                    Today
                  </button>
                )}
                <button onClick={nextMonth} className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Day-of-week headers */}
            <div className="grid grid-cols-7 gap-1.5 mb-1.5">
              {DAYS.map((d) => (
                <div key={d} className="text-center text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider py-1">
                  {d}
                </div>
              ))}
            </div>

            {/* Day tiles */}
            <div className="grid grid-cols-7 gap-1.5">
              {cells.map((cell, idx) => {
                if (cell === null) return <div key={`empty-${idx}`} />;

                const dayData   = dataByDay.get(cell);
                const isFuture  = isViewingFuture || (isCurrentMonth && cell > today.getDate());
                const isToday   = isCurrentMonth && cell === today.getDate();
                const clickable = isPastOrToday(cell) && !isViewingFuture;
                const isHovered = hoveredDay === cell;
                const isSelected = selectedDayNum === cell;

                return (
                  <div
                    key={cell}
                    className="relative group"
                    onMouseEnter={() => setHoveredDay(cell)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onClick={() => clickable && setSelectedDayNum(cell)}
                  >
                    <div
                      className={`
                        aspect-square w-full rounded-lg flex items-center justify-center
                        transition-all duration-150
                        ${getTileStyle(dayData, isFuture)}
                        ${isToday ? "ring-2 ring-[var(--primary)] ring-offset-1 ring-offset-[var(--card)]" : ""}
                        ${isSelected ? "ring-2 ring-white/60 ring-offset-1 ring-offset-[var(--card)]" : ""}
                        ${isHovered && clickable ? "brightness-125" : ""}
                        ${clickable ? "cursor-pointer" : "cursor-default"}
                      `}
                    >
                      <span className={`text-[10px] font-medium ${dayData && dayData.totalHabits > 0 ? "text-white/80" : "text-[var(--text-muted)]"}`}>
                        {cell}
                      </span>
                    </div>

                    {/* Tooltip */}
                    {isHovered && dayData && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 pointer-events-none">
                        <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-lg px-3 py-2 whitespace-nowrap text-center">
                          <p className="text-[10px] font-semibold text-[var(--text-primary)]">
                            {MONTHS[month - 1].slice(0, 3)} {cell}
                          </p>
                          {dayData.totalHabits > 0 ? (
                            <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">
                              <span className="text-[var(--primary)] font-semibold">{dayData.completedCount}</span>/{dayData.totalHabits} completed
                            </p>
                          ) : (
                            <p className="text-[10px] text-[var(--text-muted)] mt-0.5">No habits</p>
                          )}
                          {clickable && (
                            <p className="text-[10px] text-[var(--primary)]/70 mt-0.5">Click to edit</p>
                          )}
                        </div>
                        <div className="w-2 h-2 bg-[var(--card)] border-r border-b border-[var(--border)] rotate-45 mx-auto -mt-1" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ── Legend ── */}
            <div className="flex items-center gap-2 mt-6">
              <span className="text-[10px] text-[var(--text-muted)]">Less</span>
              <div className="flex gap-1">
                {[
                  "bg-[var(--surface)] border border-[var(--border)]",
                  "bg-[#1a0f3d]", "bg-[#2d1b69]", "bg-[#4c2d9e]",
                  "bg-[#6b41cc]", "bg-[var(--primary)]",
                ].map((cls, i) => (
                  <div key={i} className={`w-5 h-5 rounded-md ${cls}`} />
                ))}
              </div>
              <span className="text-[10px] text-[var(--text-muted)]">More</span>
            </div>
          </div>

          {/* ── Stats panel ── */}
          <div className="lg:w-52 grid grid-cols-2 lg:grid-cols-1 gap-3 content-start">
            <StatCard label="Consistency"     value={consistency}   unit="%" />
            <StatCard label="Longest Streak"  value={longestStreak} unit="Days" />
            <StatCard label="Total Completed" value={totalCompleted} unit="Habits" />
            <StatCard label="Total Missed"    value={totalMissed}   unit="Habits" />
            <StatCard label="Total Habits"    value={allDays[0]?.totalHabits ?? 0} unit="Active" />
          </div>
        </div>
      </div>

      {/* ── Day-log Sheet ── */}
      <Sheet open={selectedDayNum !== null} onOpenChange={(open) => { if (!open) setSelectedDayNum(null); }}>
        <SheetContent side="right" showCloseButton={false} className="bg-[var(--card)] border-[var(--border)] p-0 w-full sm:max-w-sm">

          {/* Header */}
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-[var(--border)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[var(--primary)]/15 flex items-center justify-center flex-shrink-0">
                  <CalendarDays size={17} className="text-[var(--primary)]" />
                </div>
                <div>
                  <SheetTitle className="text-sm font-semibold text-foreground leading-tight">
                    {MONTHS[month - 1]} {selectedDayNum}, {year}
                  </SheetTitle>
                  <SheetDescription className="text-xs text-[var(--text-muted)] mt-0.5">
                    {selectedDayData
                      ? `${selectedDayData.completedCount}/${selectedDayData.totalHabits} habits completed`
                      : "No habit data for this day"}
                  </SheetDescription>
                </div>
              </div>
              <button
                onClick={() => setSelectedDayNum(null)}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors flex-shrink-0"
              >
                <X size={16} />
              </button>
            </div>
          </SheetHeader>

          {/* Habit list */}
          <div className="px-6 py-5 space-y-2 overflow-y-auto">
            {!selectedDayData || selectedDayData.habits.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm text-[var(--text-muted)]">No habits were tracked on this day.</p>
              </div>
            ) : (
              selectedDayData.habits.map((habit) => {
                const isToggling = togglingHabitId === habit.habitId;
                return (
                  <button
                    key={habit.habitId}
                    onClick={() => handleHabitToggle(habit.habitId)}
                    disabled={togglingHabitId !== null}
                    className={`group w-full flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-150 text-left
                      ${habit.isCompleted
                        ? "bg-[var(--primary)]/8 border-[var(--primary)]/20"
                        : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--primary)]/30 hover:bg-[var(--primary)]/5"
                      }
                      ${togglingHabitId !== null ? "cursor-wait opacity-70" : "cursor-pointer"}
                    `}
                  >
                    {/* Checkbox */}
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 border-2 transition-all duration-150
                      ${habit.isCompleted
                        ? "bg-[var(--primary)] border-[var(--primary)]"
                        : "border-[var(--border)] bg-transparent group-hover:border-[var(--primary)]/60"
                      }`}
                    >
                      {isToggling
                        ? <Loader2 size={10} className="animate-spin text-white" />
                        : habit.isCompleted && <Check size={11} className="text-white stroke-[3]" />
                      }
                    </div>

                    {/* Name */}
                    <div className="flex-1 min-w-0">
                      <span className={`text-sm font-medium truncate block
                        ${habit.isCompleted ? "text-[var(--text-muted)] line-through" : "text-[var(--text-primary)]"}`}
                      >
                        {habit.habitName}
                      </span>
                      {habit.isMandatory && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-amber-500 mt-0.5">
                          <Star size={8} className="fill-amber-500" /> Mandatory
                        </span>
                      )}
                    </div>

                    {/* Status badge */}
                    {habit.isCompleted && !isToggling && (
                      <span className="text-[10px] text-[var(--primary)] font-medium flex-shrink-0">Done</span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Footer note */}
          <div className="px-6 pb-6">
            <p className="text-[10px] text-[var(--text-muted)] text-center">
              Tap a habit to mark it done or undo — updates your stats instantly
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default HeatmapPage;
