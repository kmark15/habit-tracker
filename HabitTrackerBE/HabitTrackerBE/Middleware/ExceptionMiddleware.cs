using HabitTrackerBE.Common;

namespace HabitTrackerBE.Middleware
{
    public class ExceptionMiddleware
    {
        public readonly RequestDelegate _next;
        private readonly ILogger<ExceptionMiddleware> _logger;
        private readonly IHostEnvironment _env;

        public ExceptionMiddleware(
            RequestDelegate next,
            ILogger<ExceptionMiddleware> logger,
            IHostEnvironment env)
        {
            _next = next;
            _logger = logger;
            _env = env;
        }

        public async Task Invoke(HttpContext context)
        {
            try { await _next(context); }
            catch (Exception ex)
            {
                // The full exception (with stack trace) always goes to the logs.
                // TraceIdentifier lets you find this exact request in the logs.
                _logger.LogError(ex,
                    "Unhandled exception. TraceId: {TraceId}",
                    context.TraceIdentifier);

                context.Response.StatusCode = 500;

                // Only show the real error message while developing.
                // In production the client gets a generic message and the
                // trace ID, never internal details.
                var errors = _env.IsDevelopment()
                    ? new List<string> { ex.Message }
                    : new List<string>();

                await context.Response.WriteAsJsonAsync(new ApiResponse<string>
                {
                    IsSuccess = false,
                    StatusCode = 500,
                    Message = $"Something went wrong. Reference: {context.TraceIdentifier}",
                    Errors = errors
                });
            }
        }
    }
}
