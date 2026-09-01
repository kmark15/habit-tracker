using HabitTrackerBE.Common;
using HabitTrackerBE.DTO.HabitEntry;
using HabitTrackerBE.Models;
using HabitTrackerBE.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace HabitTrackerBE.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/habit-entries")]
    public class HabitEntryController : Controller
    {
        public readonly IHabitEntryService _service;
        public HabitEntryController(IHabitEntryService service)
        {
            _service = service;
        }

        [HttpPost("toggle")]
        public async Task<IActionResult> Toggle(ToggleHabitEntryDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var result = await _service.Toggle(dto, userId);
            return Ok(ApiResponse<HabitEntryDto>.SuccessResponse(result, "Toggled successfully"));
        }

        [HttpGet]
        public async Task<IActionResult> GetMonthly([FromQuery] GetMonthQueryDto query)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var data = await _service.GetMonthly(userId, query.Month, query.Year);

            return Ok(ApiResponse<List<HabitEntryCalendarDto>>.SuccessResponse(data, "Monthly data fetched."));

        }

        [HttpGet("week")]
        public async Task<IActionResult> GetWeekStatus() {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var result = await _service.GetWeekStatus(userId);
            return Ok(ApiResponse<List<WeekStatusDto>>.SuccessResponse(result, "week status fetched successfully."));
        }
    }
}
