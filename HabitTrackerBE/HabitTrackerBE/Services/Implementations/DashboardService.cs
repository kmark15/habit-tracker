using HabitTrackerBE.DTO;
using HabitTrackerBE.Repositories.Interfaces;
using HabitTrackerBE.Services.Interfaces;

namespace HabitTrackerBE.Services.Implementations
{
    public class DashboardService : IDashboardService
    {
        private readonly IHabitRepository _habitRepo;
        private readonly IHabitEntryRepository _entryRepo;

        public DashboardService(IHabitRepository repo, IHabitEntryRepository entryRepo)
        {
            _habitRepo = repo;
            _entryRepo = entryRepo;
        }

        public async Task<DashboardDto> GetDashboard(int userId)
        {
            var today = DateTime.UtcNow.Date;
            int daysInMonth = DateTime.DaysInMonth(today.Year, today.Month);
            var habits = await _habitRepo.GetActiveHabits(userId);
            var entries = await _entryRepo.GetAllByUser(userId);

            // MandatoryIds
            var mandatoryIds = habits.Where(h => h.IsMandatory).Select(h => h.Id).ToList();

            // Completed Today count
            var completedToday = entries.Count(e => e.Date.Date == today && e.IsCompleted);

            // Active days count
            var activeDays = entries.Where(e => e.IsCompleted).Select(e => e.Date.Date).Distinct().Count();

            // Streak (current month, consecutive days backward from today)
            int streak = 0;
            for (int i = 0; i < daysInMonth; i++)
            {
                var date = today.AddDays(-i);
                var completedMandatory = entries
                    .Where(e => e.Date.Date == date && e.IsCompleted && mandatoryIds.Contains(e.HabitId))
                    .Select(e => e.HabitId)
                    .Distinct()
                    .Count();

                if (mandatoryIds.Count > 0 && mandatoryIds.Count == completedMandatory)
                {
                    streak++;
                }
                else
                {
                    break;
                }
            }

            // Consistency = completed mandatory / expected mandatory for current month
            var startOfMonth = new DateTime(today.Year, today.Month, 1);
            var endOfMonth = startOfMonth.AddMonths(1).AddDays(-1);

            var monthlyEntries = entries
                .Where(e => e.Date.Date >= startOfMonth && e.Date.Date <= endOfMonth && e.IsCompleted && mandatoryIds.Contains(e.HabitId))
                .ToList();

            var totalMandatoryExpected = mandatoryIds.Count * daysInMonth;
            var completedMandatoryInMonth = monthlyEntries.Count;

            int consistency = 0;
            if (totalMandatoryExpected > 0)
            {
                consistency = (completedMandatoryInMonth * 100) / totalMandatoryExpected;
            }

            return new DashboardDto
            {
                Streak = streak,
                ActiveDays = activeDays,
                Consistency = consistency,
                CompletedToday = completedToday,
                TotalHabits = habits.Count,
                Mandatoryhabits = mandatoryIds.Count,
            };
        }
    }
}
