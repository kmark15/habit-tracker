using System.ComponentModel.DataAnnotations;

namespace HabitTrackerBE.DTO
{
    public class LoginDto
    {
        [Required(ErrorMessage ="Email is required")]
        [EmailAddress(ErrorMessage = "Invalid email")]
        public string  Email { get; set; }

        [Required(ErrorMessage = "Password is required")]
        [MinLength(6, ErrorMessage = "password must be of minimum 6 characters") ]
        public string Password { get; set; }
    }
}
