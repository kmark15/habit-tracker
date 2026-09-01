using HabitTrackerBE.DTO;
using HabitTrackerBE.Repositories.Interfaces;
using HabitTrackerBE.Services.Interfaces;

namespace HabitTrackerBE.Services.Implementations
{
    public class DashboardService : IDashboardService
    {
        public readonly IHabitRepository _habitRepo;
        public readonly IHabitEntryRepository _entryRepo;
        public DashboardService(IHabitRepository repo, IHabitEntryRepository entryRepo) {

            _habitRepo = repo;
            _entryRepo = entryRepo;
        }
        public async Task<DashboardDto> GetDashboard(int userId)
        {
            var today = DateTime.Now.Date;
            int daysInMonth = DateTime.DaysInMonth(today.Year, today.Month);
            var habits = await _habitRepo.GetActiveHabits(userId);
            var entries = await _entryRepo.GetAllByUser(userId);

            // MandatoryIds
            var mandatoryIds = habits.Where(h => h.IsMandatory).Select(h => h.Id).ToList();

            // Completed Today count
            var completedToday = entries.Count(e => e.Date.Date == today && e.IsCompleted);

           // Active days count
            var activeDays = entries.Where(e => e.IsCompleted).Select(e => e.Date).Distinct().Count();

            // Streak month wise
            int streak = 0;
            for (int i = 0; i < daysInMonth; i++) {
                var date = today.AddDays(-i);
                var todayCompletedHabits = entries.Where(e => e.Date.Date == date && e.IsCompleted);
                todayCompletedHabits.Select(h => h.Id);
                var completedMandatory = todayCompletedHabits.Where(e => mandatoryIds.Contains(e.HabitId)).Count();

                if (mandatoryIds.Count > 0 && mandatoryIds.Count == completedMandatory)
                {
                    streak++;
                }
                else {
                    break;
                }
            }

            // Consistency
            var totalManatoryexpected = mandatoryIds.Count * 30;

            var completedMandatoryHabits = entries.Where(e => e.IsCompleted && mandatoryIds.Contains(e.HabitId)).Count();

            int consistency = 0;
            if (totalManatoryexpected > 0) {
                consistency = (completedMandatoryHabits * 100) / totalManatoryexpected;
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
