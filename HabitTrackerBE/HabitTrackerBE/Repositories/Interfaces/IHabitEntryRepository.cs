using HabitTrackerBE.Models;

namespace HabitTrackerBE.Repositories.Interfaces
{
    public interface IHabitEntryRepository
    {
        Task<HabitEntry> GetByHabitAndDate(int habitId, DateTime date, int userId);
        Task Add(HabitEntry entry);
        Task<List<HabitEntry>> GetEntriesByMonth(int userId, int month, int year);
        Task<List<HabitEntry>> GetByDate(int userId, DateTime date);
        Task save();
        Task<List<HabitEntry>> GetRange(int userid, DateTime start, DateTime end);
        Task<List<HabitEntry>> GetAllByUser(int userId);
    }
}
