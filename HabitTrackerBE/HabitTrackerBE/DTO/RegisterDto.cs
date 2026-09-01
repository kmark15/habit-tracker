using System.ComponentModel.DataAnnotations;

namespace HabitTrackerBE.DTO
{
    public class RegisterDto
    {
        [Required]
        [StringLength(50, MinimumLength = 3, ErrorMessage = "Name must be of 3-50 characters length")]
        public string Name { get; set; }
        [Required]
        [EmailAddress(ErrorMessage = "Invalid email format")]
        public string Email { get; set; }
        [Required]
        [MinLength(6, ErrorMessage = "Password must be of mininum 6 characters")]
        public string  Password { get; set; }

    }
}
