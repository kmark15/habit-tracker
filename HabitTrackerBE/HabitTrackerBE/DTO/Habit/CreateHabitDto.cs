using System.ComponentModel.DataAnnotations;

namespace HabitTrackerBE.DTO.Habit
{
    public class CreateHabitDto
    {
        [Required]
        [MaxLength(50, ErrorMessage = "Title can't be greater then 50 characters")]
        public string Title { get; set; }
        [StringLength(100, ErrorMessage = "Descrition cannot be greater then 100 characters")]
        public string? Description { get; set; }
        public bool IsMandatory { get; set; } = false;
    }
}
