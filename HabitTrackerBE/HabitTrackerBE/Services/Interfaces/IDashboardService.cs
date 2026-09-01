using HabitTrackerBE.DTO;

namespace HabitTrackerBE.Services.Interfaces
{
    public interface IDashboardService
    {
        Task<DashboardDto> GetDashboard(int userId);
    }
}
