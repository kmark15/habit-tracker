import {
  Flame,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  CheckSquare,
} from "lucide-react";

import StatCard from "./StatCard";

const Dashboard = () => {
  // const dashboardData = {
  //   stats: {
  //     streak: 5,
  //     activeDays: 18,
  //     consistency: 72,
  //     completedToday: 3,
  //     totalToday: 5,
  //   },
  // };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Good Morning 👋
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Keep going! consistency is the key to success.
        </p>
      </div>

      {/* Stats */}
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
  <StatCard
    title="Streak"
    value={5}
    description="Day Streak"
    icon={<Flame size={18} />}
  />

  <StatCard
    title="Active Days"
    value={18}
    description="Active Days"
    icon={<CalendarDays size={18} />}
  />

  <StatCard
    title="Consistency"
    value="72%"
    description="Consistency"
    icon={<ChartNoAxesColumnIncreasing size={18} />}
  />

  <StatCard
    title="Completed Today"
    value="3 / 5"
    description="Habits completed"
    icon={<CheckSquare size={18} />}
  />
</div>

      {/* Weekly + Today's Habits */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold text-foreground">
            Weekly Progress
          </h2>

          <div className="mt-5">{/* WeeklyTracker will come here */}</div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold text-foreground">
            Today's Habits
          </h2>

          <div className="mt-5">{/* TodayHabits will come here */}</div>
        </div>
      </div>

      {/* Monthly Activity */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-foreground">
          Monthly Activity
        </h2>

        <div className="mt-5">{/* MonthlyHeatmap will come here */}</div>
      </div>
    </div>
  );
};

export default Dashboard;
