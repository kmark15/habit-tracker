using HabitTrackerBE.Data;
using HabitTrackerBE.DTO.Habit;
using HabitTrackerBE.Models;
using HabitTrackerBE.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace HabitTrackerBE.Repositories.Implementations
{
    public class HabitRepository : IHabitRepository
    {
        public readonly AppDbContext _context;
        public HabitRepository(AppDbContext context)
        {
            _context = context;
        }
        public List<Habit> GetHabits(int userId)
        {
            return _context.Habits.Where(h => h.UserId == userId).ToList();
        }

        public Habit GetById(int id, int userId)
        {
            return _context.Habits.FirstOrDefault(h => h.Id == id && h.UserId == userId);
        }

        public async Task<List<Habit>> GetActiveHabits(int userId) {
            return await _context.Habits.Where(h => h.IsActive && h.UserId == userId).ToListAsync();
        }

        public async Task<List<Habit>> GetUserHabits(int userId)
        {
            return await _context.Habits.Where(x => x.UserId == userId).ToListAsync();
        }

        public void Update(Habit habit) {
            _context.Habits.Update(habit);
        }

        public void AddHabit(Habit habit) {

            _context.Habits.Add(habit);
        }

        public void Delete(Habit habit) {
            _context.Habits.Remove(habit);
        }

        public void save() {
            _context.SaveChanges();
        }

    }
}
