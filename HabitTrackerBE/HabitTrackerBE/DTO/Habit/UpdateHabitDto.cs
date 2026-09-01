namespace HabitTrackerBE.DTO.Habit
{
    public class UpdateHabitDto
    {
        public string Name { get; set; }
        public string? Description { get; set; }
        public bool IsMandatory { get; set; }
        public bool IsActive { get; set; }
    }
}
