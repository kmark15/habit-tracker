namespace HabitTrackerBE.DTO.Habit
{
    public class TodayHabitDto
    {
        public int HabitId { get; set; }
        public string Title { get; set; }
        public bool IsMandatory { get; set; }
        public bool IsCompleted { get; set; }
    }
}
