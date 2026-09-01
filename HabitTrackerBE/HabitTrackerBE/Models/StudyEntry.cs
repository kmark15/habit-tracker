namespace HabitTrackerBE.Models
{
    public class StudyEntry
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string Name { get; set; }
        public DateTime StudyDate { get; set; }
        public decimal HoursStudied { get; set; }
        public DateTime? CreatedTime { get; set; }
        public string Notes { get; set; }
    }
}
