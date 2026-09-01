namespace HabitTrackerBE.DTO
{
    public class DashboardDto
    {
        public int Streak { get; set; }
        public int ActiveDays { get; set; }
        public int Consistency { get; set; }
        public int TotalHabits { get; set; }
        public int CompletedToday { get; set; }
        public int Mandatoryhabits { get; set; }
    }
}
