using HabitTrackerBE.Common;

namespace HabitTrackerBE.Middleware
{
    public class ExceptionMiddleware
    {
        public readonly RequestDelegate _next;
        public ExceptionMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task Invoke(HttpContext context)
        {
            try { await _next(context); }
            catch (Exception)
            {
                context.Response.StatusCode = 500;
                await context.Response.WriteAsJsonAsync(new ApiResponse<string>
                {
                    IsSuccess = false,
                    StatusCode = 500, 
                    Message = "Something went wrong",
                    Errors = new List<string> { "Internal Server Error" }
                });
            }
        }
    }
}
