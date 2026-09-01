using HabitTrackerBE.Common;
using HabitTrackerBE.DTO;
using HabitTrackerBE.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.OpenApi.Validations;
using System.Security.Claims;

namespace HabitTrackerBE.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/dashboard")]
    public class DashboardController : Controller
    {
        public readonly IDashboardService _service;

        public DashboardController(IDashboardService service)
        {
            _service = service;
        }

        [ProducesResponseType(200)]
        [ProducesResponseType(400)]
        [HttpGet]
        public async Task<IActionResult> GetDashboardDetails()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
            var result = await _service.GetDashboard(userId);
            return Ok(
           ApiResponse<DashboardDto>
           .SuccessResponse(
               result,
               "Dashboard fetched successfully."));
        }
    }
}

