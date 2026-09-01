using HabitTrackerBE.Models;
using Microsoft.EntityFrameworkCore;

namespace HabitTrackerBE.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options): base(options) {}
        public DbSet<User> Users { get; set; }
        public DbSet<Habit> Habits { get; set; }
        public DbSet<HabitEntry> HabitEntries { get; set; }
        public DbSet<StudyEntry> StudyEntries { get; set; }
        public DbSet<Goal> Goals { get; set; }
        

    }
}
