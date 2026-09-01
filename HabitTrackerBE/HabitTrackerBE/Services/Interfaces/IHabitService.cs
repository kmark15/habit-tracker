using HabitTrackerBE.DTO.Habit;
using HabitTrackerBE.DTO.HabitEntry;
using HabitTrackerBE.Models;

namespace HabitTrackerBE.Services.Interfaces
{
    public interface IHabitService
    {
        List<Habit> GetHabits(int userId);
        Habit CreateHabit(int userId, CreateHabitDto dto);
        bool DeleteHabitById(int id, int userId);
        bool UpdateHabitById(int id, int userId, UpdateHabitDto dto);
        Task<List<TodayHabitDto>> GetTodayHabits(int userId);

    }
}
