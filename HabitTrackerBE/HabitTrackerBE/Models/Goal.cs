namespace HabitTrackerBE.Models
{
    public class Goal
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string Title { get; set; }
        public int? TargetValue { get; set; }
        public int? CurrentValue { get; set; }
        public DateTime? StartTime  { get; set; }
        public DateTime? EndDate { get; set; }
        public DateTime? CreatedAt { get; set; }
    }
}
