using HabitTrackerBE.Common;
using HabitTrackerBE.DTO.Habit;
using HabitTrackerBE.Repositories.Interfaces;
using HabitTrackerBE.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Query.Internal;
using System.Security.Claims;

namespace HabitTrackerBE.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/habit")]
    public class HabitsController : ControllerBase
    {
        public readonly IHabitService _service;
        public HabitsController(IHabitService service)
        {
            _service = service;
        }

        [HttpGet("all")]
        public IActionResult GetHabits()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);

            var habits = _service.GetHabits(userId);
            return Ok(ApiResponse<object>.SuccessResponse(habits, "Habits fetched successfully."));
        }

        [HttpPost]
        public IActionResult CreateHabit(CreateHabitDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);

            var habit = _service.CreateHabit(userId, dto);
            return Ok(ApiResponse<object>.SuccessResponse(habit, "Habit created successfully"));
        }

        [ProducesResponseType(200)]
        [ProducesResponseType(400)]
        [HttpDelete("{id}")]
        public IActionResult DeleteHabit(int id)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var success = _service.DeleteHabitById(id, userId);
            if (success)
                return Ok(ApiResponse<string>.SuccessResponse(null, "Habit deleted successfully"));
            else
                return BadRequest(ApiResponse<string>.FailedResponse(new List<string> { "Habit Id not found", "Delete failed" }));
        }

        [ProducesResponseType(200)]
        [HttpGet("today")]
        public async Task<IActionResult> GetTodayHabits()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var todayHabits = await _service.GetTodayHabits(userId);
            return Ok(ApiResponse<List<TodayHabitDto>>.SuccessResponse(todayHabits, "Today habits fetched successfully."));
        }

        [ProducesResponseType(200)]
        [ProducesResponseType(400)]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateHabit(int id, [FromBody] UpdateHabitDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var success = _service.UpdateHabitById(id, userId, dto);
            if (success)
                return Ok(ApiResponse<string>.SuccessResponse(null, "Habit updated successfully"));
            else
                return BadRequest(ApiResponse<string>.FailedResponse(new List<string> { "Habit Id not found", "Update failed" }));
        }
    }
}
