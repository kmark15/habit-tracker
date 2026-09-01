using HabitTrackerBE.DTO.Habit;
using HabitTrackerBE.Models;

namespace HabitTrackerBE.Repositories.Interfaces
{
    public interface IHabitRepository
    {
        List<Habit> GetHabits(int userId);
        Habit GetById(int id, int userId);
        Task<List<Habit>> GetActiveHabits(int userId);
        Task<List<Habit>> GetUserHabits(int userId);
        void Update(Habit habit);
        void AddHabit(Habit habit);
        void Delete(Habit habit);
        void save();
    }
}
