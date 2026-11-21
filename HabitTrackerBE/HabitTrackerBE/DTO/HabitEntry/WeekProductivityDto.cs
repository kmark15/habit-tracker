namespace HabitTrackerBE.DTO.HabitEntry
{
    public class WeekProductivityDto
    {
        public int Completed { get; set; }
        public int Missed { get; set; }
        public int Pending { get; set; }
        public int Total { get; set; }
        public double CompletionRate { get; set; }
    }
}