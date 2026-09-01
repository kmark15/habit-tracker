using Microsoft.AspNetCore.Http;

namespace HabitTrackerBE.Common
{
    public class ApiResponse<T>
    {
        public bool IsSuccess { get; set; }    
        public int StatusCode { get; set; }
        public string Message { get; set; }
        public T Data { get; set; }
        public List<String> Errors { get; set; }

        public static ApiResponse<T> SuccessResponse(T data, string message = null, int statusCode  = 200) {
            return new ApiResponse<T>
            {
                IsSuccess = true,
                StatusCode =  statusCode,
                Message = message,
                Data = data,
                Errors = null
            };
        }

        public static ApiResponse<T> FailedResponse(List<String> errors, string message = "failed", int statusCode  = 400) {
            return new ApiResponse<T>
            {
                IsSuccess = false,
                StatusCode = statusCode,
                Message = message,
                Data = default,
                Errors = errors,
            };
        }
    }
}
