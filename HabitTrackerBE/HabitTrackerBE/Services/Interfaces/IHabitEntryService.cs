using HabitTrackerBE.DTO.Habit;
using HabitTrackerBE.DTO.HabitEntry;

namespace HabitTrackerBE.Services.Interfaces
{
    public interface IHabitEntryService
    {
        Task<HabitEntryDto> Toggle(ToggleHabitEntryDto dto, int userId);

        Task<List<HabitEntryCalendarDto>> GetMonthly(int userId, int month, int year);

        Task<List<WeekStatusDto>> GetWeekStatus(int userId);

        Task<WeekProductivityDto> GetWeekProductivity(int userId);
    }
}
