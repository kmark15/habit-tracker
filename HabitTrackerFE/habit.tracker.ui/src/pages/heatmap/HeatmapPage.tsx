import { useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, AlertTriangle } from "lucide-react";
import { useGetMonthlyHabitsQuery, useGetDashboardQuery } from "@/services/dashboardApi";
import type { CalendarDayDto } from "@/services/dashboardApi";

// ── Purple shade by completion % ─────────────────────────────────────────────
const getTileStyle = (day: CalendarDayDto | undefined, isFuture: boolean): string => {
  if (!day || day.totalHabits === 0) {
    return isFuture
      ? "bg-[var(--surface)] border border-[var(--border)] opacity-30"
      : "bg-[var(--surface)] border border-[var(--border)]";
  }
  const pct = day.completedCount / day.totalHabits;
  if (pct === 0)    return "bg-[#1a0f3d] border border-[#2d1b6e]/40";
  if (pct <= 0.25)  return "bg-[#2d1b69] border border-[#3d2585]/40";
  if (pct <= 0.50)  return "bg-[#4c2d9e] border border-[#5c3bb5]/40";
  if (pct <= 0.75)  return "bg-[#6b41cc] border border-[#7a52d4]/40";
  return "bg-[var(--primary)] border border-[var(--primary)]/60 shadow-sm shadow-[var(--primary)]/30";
};

// ── Month label ───────────────────────────────────────────────────────────────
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
    {unit === "Days" && <p className="text-[10px] text-[var(--text-muted)] mt-1">this month</p>}
    {unit === "%" && <p className="text-[10px] text-[var(--text-muted)] mt-1">This Month</p>}
    {unit === "Habits" && <p className="text-[10px] text-[var(--text-muted)] mt-1">this month</p>}
    {unit === "Active" && <p className="text-[10px] text-[var(--text-muted)] mt-1">currently active</p>}
  </div>
);

// ── Page ─────────────────────────────────────────────────────────────────────
const HeatmapPage = () => {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [hoveredDay, setHoveredDay] = useState<{ day: CalendarDayDto; num: number } | null>(null);

  const { data, isLoading, error } = useGetMonthlyHabitsQuery({ month, year });
  const { data: dashboard } = useGetDashboardQuery();

  const prevMonth = () => {
    if (month === 1) { setMonth(12); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (month === 12) { setMonth(1); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  };

  const goToday = () => {
    setMonth(today.getMonth() + 1);
    setYear(today.getFullYear());
  };

  // ── Calendar grid ────────────────────────────────────────────────────────
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayOfMonth = new Date(year, month - 1, 1);
  // Convert JS Sunday=0 to Monday=0 offset
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7;

  // Map API data by day-of-month number
  const dataByDay = new Map<number, CalendarDayDto>();
  (data ?? []).forEach((d) => {
    const dayNum = new Date(d.date).getDate();
    dataByDay.set(dayNum, d);
  });

  // Build cell list: null = empty prefix, number = day
  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const isCurrentMonth = month === today.getMonth() + 1 && year === today.getFullYear();
  const isViewingFuture = year > today.getFullYear() || (year === today.getFullYear() && month > today.getMonth() + 1);

  // Returns true if a day number is strictly in the past (before today)
  const isPastDay = (dayNum: number): boolean => {
    if (year < today.getFullYear()) return true;
    if (year > today.getFullYear()) return false;
    if (month < today.getMonth() + 1) return true;
    if (month > today.getMonth() + 1) return false;
    return dayNum < today.getDate();
  };

  // Returns true if a day is today or in the past
  const isPastOrToday = (dayNum: number): boolean => {
    if (year < today.getFullYear()) return true;
    if (year > today.getFullYear()) return false;
    if (month < today.getMonth() + 1) return true;
    if (month > today.getMonth() + 1) return false;
    return dayNum <= today.getDate();
  };

  // ── Stats ────────────────────────────────────────────────────────────────
  const allDays = data ?? [];

  // For current month: use dashboard API directly (guaranteed same value as dashboard card).
  // For past/future months: compute from calendar data using the same formula.
  let consistency: number;
  if (isCurrentMonth) {
    consistency = dashboard?.consistency ?? 0;
  } else {
    const mandatoryCount = allDays[0]?.habits.filter((h) => h.isMandatory).length ?? 0;
    const completedMandatory = allDays.reduce(
      (s, d) => s + d.habits.filter((h) => h.isMandatory && h.isCompleted).length, 0
    );
    const totalMandatoryExpected = mandatoryCount * daysInMonth;
    consistency = totalMandatoryExpected > 0
      ? Math.floor((completedMandatory * 100) / totalMandatoryExpected)
      : 0;
  }

  const totalCompleted = allDays.reduce((s, d) => s + d.completedCount, 0);

  // Total missed: only past days (today is in-progress, not missed)
  const totalMissed = allDays
    .filter((d) => d.totalHabits > 0 && isPastDay(new Date(d.date).getDate()))
    .reduce((s, d) => s + (d.totalHabits - d.completedCount), 0);

  // Longest streak: consecutive days up to today only
  let longestStreak = 0;
  let currentStreak = 0;
  const lastCountableDay = isCurrentMonth ? today.getDate() : daysInMonth;
  for (let d = 1; d <= lastCountableDay; d++) {
    const entry = dataByDay.get(d);
    if (entry && entry.completedCount > 0) {
      currentStreak++;
      if (currentStreak > longestStreak) longestStreak = currentStreak;
    } else {
      currentStreak = 0;
    }
  }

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
    <div className="space-y-6">
      {/* ── Header ── */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground flex items-center gap-2">
          <CalendarDays size={22} className="text-[var(--primary)]" />
          Monthly Heatmap
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">Overview of your consistency</p>
      </div>

      {/* ── Main layout ── */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* ── Calendar card ── */}
        <div className="flex-1 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">

          {/* Month navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={prevMonth}
              className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-base font-semibold text-[var(--text-primary)]">
              {MONTHS[month - 1]} {year}
            </span>

            <div className="flex items-center gap-2">
              {!isCurrentMonth && (
                <button
                  onClick={goToday}
                  className="px-3 py-1 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] transition-colors"
                >
                  Today
                </button>
              )}
              <button
                onClick={nextMonth}
                className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors"
              >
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
              if (cell === null) {
                return <div key={`empty-${idx}`} />;
              }

              const dayData = dataByDay.get(cell);
              const isFuture = isViewingFuture || (isCurrentMonth && cell > today.getDate());
              const isToday = isCurrentMonth && cell === today.getDate();
              const tileStyle = getTileStyle(dayData, isFuture);
              const isHovered = hoveredDay?.num === cell;

              return (
                <div
                  key={cell}
                  className="relative group"
                  onMouseEnter={() => dayData ? setHoveredDay({ day: dayData, num: cell }) : setHoveredDay(null)}
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  <div
                    className={`
                      aspect-square w-full rounded-lg flex items-center justify-center
                      transition-all duration-150 cursor-default
                      ${tileStyle}
                      ${isToday ? "ring-2 ring-[var(--primary)] ring-offset-1 ring-offset-[var(--card)]" : ""}
                      ${isHovered ? "z-10 brightness-125" : ""}
                    `}
                  >
                    <span className={`text-[10px] font-medium
                      ${dayData && dayData.totalHabits > 0
                        ? "text-white/80"
                        : "text-[var(--text-muted)]"
                      }`}
                    >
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
                            <span className="text-[var(--primary)] font-semibold">{dayData.completedCount}</span>
                            /{dayData.totalHabits} completed
                          </p>
                        ) : (
                          <p className="text-[10px] text-[var(--text-muted)] mt-0.5">No habits</p>
                        )}
                      </div>
                      {/* Arrow */}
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
                "bg-[#1a0f3d]",
                "bg-[#2d1b69]",
                "bg-[#4c2d9e]",
                "bg-[#6b41cc]",
                "bg-[var(--primary)]",
              ].map((cls, i) => (
                <div key={i} className={`w-5 h-5 rounded-md ${cls}`} />
              ))}
            </div>
            <span className="text-[10px] text-[var(--text-muted)]">More</span>
          </div>
        </div>

        {/* ── Stats panel ── */}
        <div className="lg:w-52 grid grid-cols-2 lg:grid-cols-1 gap-3 content-start">
          <StatCard label="Consistency" value={consistency} unit="%" />
          <StatCard label="Longest Streak" value={longestStreak} unit="Days" />
          <StatCard label="Total Completed" value={totalCompleted} unit="Habits" />
          <StatCard label="Total Missed" value={totalMissed} unit="Habits" />
          <StatCard label="Total Habits" value={allDays[0]?.totalHabits ?? 0} unit="Active" />
        </div>
      </div>
    </div>
  );
};

export default HeatmapPage;
