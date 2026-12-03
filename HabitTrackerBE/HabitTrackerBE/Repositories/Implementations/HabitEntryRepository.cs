using HabitTrackerBE.Data;
using HabitTrackerBE.Models;
using HabitTrackerBE.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Runtime.InteropServices;

namespace HabitTrackerBE.Repositories.Implementations
{
    public class HabitEntryRepository: IHabitEntryRepository
    {
        public readonly AppDbContext _context;
        public HabitEntryRepository(AppDbContext context) {
            _context = context;
        }

        public async Task<HabitEntry> GetByHabitAndDate(int habitId, DateTime date, int userId){
            return await _context.HabitEntries.FirstOrDefaultAsync(x => x.HabitId == habitId && x.Date.Date == date.Date && x.UserId == userId);
        }

        public async Task<List<HabitEntry>> GetEntriesByMonth(int userId, int month, int year)
        {
            return await _context.HabitEntries.Where(x => x.UserId == userId && x.Date.Month == month && x.Date.Year == year).ToListAsync();
        }

        public async Task<List<HabitEntry>> GetByDate(int userId, DateTime date)
        {
            return await _context.HabitEntries.Where(e => e.UserId == userId && e.Date.Date == date).ToListAsync();
        }


        public async Task Add(HabitEntry entry) {
            await _context.HabitEntries.AddAsync(entry);
        }

        public async Task save()
        {
            await _context.SaveChangesAsync();
        }

        public async Task<List<HabitEntry>> GetRange(int userId, DateTime start, DateTime end) {
            return await _context.HabitEntries.Where(e => e.UserId == userId && e.Date.Date >= start.Date && e.Date.Date <= end.Date).ToListAsync();
        }

        public async Task<List<HabitEntry>> GetAllByUser(int userId) {
            return await _context.HabitEntries.Where(x => x.UserId == userId).ToListAsync();
        }
    }
}
