using HabitTrackerBE.Common;
using HabitTrackerBE.Data;
using HabitTrackerBE.DTO;
using HabitTrackerBE.Helpers;
using HabitTrackerBE.Models;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Migrations.Operations;

namespace HabitTrackerBE.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : Controller
    {
        public readonly AppDbContext _context;
        public AuthController(AppDbContext context) {
            this._context = context;

        }

        [HttpPost("register")]
        public IActionResult Register(RegisterDto registerDto) {
            var existingUser = _context.Users.FirstOrDefault(x => x.Email == registerDto.Email);
            if (existingUser != null) {
      
                return BadRequest(ApiResponse<String>.FailedResponse(new List<string> { "Email already exists" }, "Registration failed"));
            }
            var user = new User
            {
                Email = registerDto.Email,
                Name = registerDto.Name,
                Password = BCrypt.Net.BCrypt.HashPassword(registerDto.Password)
            };
            _context.Users.Add(user);
            _context.SaveChanges();
            return Ok(ApiResponse<string>.SuccessResponse(
               null,
               "User registered successfully"
               ));
        }

        [HttpPost("login")]
        public IActionResult Login(LoginDto dto, [FromServices] JwtHelper jwthelper) {

            var user = _context.Users.FirstOrDefault(u => u.Email == dto.Email);

            if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.Password)) {
                return Unauthorized(ApiResponse<String>.FailedResponse(new List<string> { "Invalid credentails"}, "Login failed"));
            }

            var token = jwthelper.GenerateToken(user);
            return Ok(ApiResponse<object>.SuccessResponse(new { token},
                "Login successfull"));
        }
        
    }
}
