namespace HabitTrackerBE.DTO.HabitEntry
{
    public class HabitStatusDto {
        public int HabitId { get; set; }
        public string HabitName { get; set; }
        public bool IsCompleted { get; set; }
        public bool IsMandatory { get; set; }
    }
    public class HabitEntryCalendarDto
    {
        public DateTime Date { get; set; }
        public int TotalHabits { get; set; }
        public int CompletedCount { get; set; }
        public List<HabitStatusDto> Habits { get; set; }
    }
}
