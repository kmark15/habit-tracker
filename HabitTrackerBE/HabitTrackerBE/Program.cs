using HabitTrackerBE.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Microsoft.Extensions.Options;
using HabitTrackerBE.Helpers;
using HabitTrackerBE.Repositories.Interfaces;
using HabitTrackerBE.Repositories.Implementations;
using HabitTrackerBE.Services.Interfaces;
using HabitTrackerBE.Services.Implementations;
using HabitTrackerBE.Middleware;
using HabitTrackerBE.Common;
using Microsoft.AspNetCore.Mvc;
using FluentValidation.AspNetCore;
using FluentValidation;

var builder = WebApplication.CreateBuilder(args);

// Read the "Jwt" section from appsettings.json.
//
// Example:
// "Jwt": {
//     "Key": "...",
//     "Issuer": "...",
//     "Audience": "..."
// }
var jwtSettings = builder.Configuration.GetSection("Jwt");
var allowedOrigins = builder.Configuration
    .GetSection("AllowedOrigins")
    .Get<string[]>();

// ============================================================
// JWT AUTHENTICATION CONFIGURATION
// ============================================================

// Tell ASP.NET Core that JWT Bearer Authentication
// will be used for authenticating API requests.
builder.Services.AddAuthentication(options =>
{
    // Authentication scheme used to identify the current user.
    options.DefaultAuthenticateScheme =
        JwtBearerDefaults.AuthenticationScheme;

    // Authentication scheme used when authentication fails
    // and ASP.NET Core needs to challenge the user.
    options.DefaultChallengeScheme =
        JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    // Configure how incoming JWT tokens should be validated.
    options.TokenValidationParameters = new TokenValidationParameters
    {
        // Validate that the token was created by the expected issuer.
        ValidateIssuer = true,

        // Validate that the token was created for the expected audience.
        ValidateAudience = true,

        // Validate that the token has not expired.
        ValidateLifetime = true,

        // Validate that the token was signed using our trusted secret key.
        ValidateIssuerSigningKey = true,

        // Expected issuer of the JWT.
        // Must match the issuer used while generating the token.
        ValidIssuer = jwtSettings["Issuer"],

        // Expected audience of the JWT.
        // Must match the audience used while generating the token.
        ValidAudience = jwtSettings["Audience"],

        // Secret key used to verify the JWT signature.
        //
        // This is the same key that JwtHelper uses when generating
        // the token.
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwtSettings["Key"])
        )
    };
});


// ============================================================
// DATABASE CONFIGURATION
// ============================================================

// Register Entity Framework Core DbContext.
//
// This allows repositories/services to use AppDbContext
// to communicate with SQL Server.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy
            .WithOrigins(allowedOrigins!)
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});


// ============================================================
// CONTROLLERS
// ============================================================

// Register MVC/API controllers.
builder.Services.AddControllers();


// ============================================================
// FLUENT VALIDATION
// ============================================================

// Automatically execute FluentValidation validators
// before the controller action is executed.
builder.Services.AddFluentValidationAutoValidation();

// Enables FluentValidation support on the client side.
builder.Services.AddFluentValidationClientsideAdapters();

// Automatically find and register all validators
// present in the assembly containing Program.
builder.Services.AddValidatorsFromAssemblyContaining<Program>();


// ============================================================
// AUTOMAPPER
// ============================================================

// Register AutoMapper and load MappingProfile/configuration
// from the assembly containing Program.
builder.Services.AddAutoMapper(typeof(Program));


// ============================================================
// CUSTOM VALIDATION RESPONSE
// ============================================================

// Customize ASP.NET Core's default validation response.
//
// When ModelState validation fails, instead of returning
// ASP.NET Core's default validation response, we return
// our common ApiResponse<object> structure.
builder.Services.Configure<ApiBehaviorOptions>(options =>
{
    options.InvalidModelStateResponseFactory = context =>
    {
        // Collect all validation error messages.
        var errors = context.ModelState.Values
            .SelectMany(v => v.Errors)
            .Select(e => e.ErrorMessage)
            .ToList();

        // Return validation errors using our standard API response.
        return new BadRequestObjectResult(
            new ApiResponse<object>
            {
                IsSuccess = false,
                StatusCode = 400,
                Message = "Validation failed",
                Errors = errors
            }
        );
    };
});


// ============================================================
// SWAGGER / OPENAPI
// ============================================================

// Enables API endpoint discovery for Swagger.
builder.Services.AddEndpointsApiExplorer();

// Generates Swagger/OpenAPI documentation.
builder.Services.AddSwaggerGen();


// ============================================================
// DEPENDENCY INJECTION
// ============================================================

// Register JwtHelper so it can be injected into services
// such as AuthService.
//
// Example:
// public AuthService(JwtHelper jwtHelper) { ... }
builder.Services.AddScoped<JwtHelper>();


// ----------------------
// Habit Repository
// ----------------------
// Whenever IHabitRepository is requested,
// ASP.NET Core creates/uses HabitRepository.
builder.Services.AddScoped<IHabitRepository, HabitRepository>();


// ----------------------
// Habit Service
// ----------------------
// Whenever IHabitService is requested,
// ASP.NET Core provides HabitService.
builder.Services.AddScoped<IHabitService, HabitService>();


// ----------------------
// Habit Entry Repository
// ----------------------
builder.Services.AddScoped<IHabitEntryRepository, HabitEntryRepository>();


var app = builder.Build();


// ============================================================
// HTTP REQUEST PIPELINE
// ============================================================

// Swagger is enabled only in Development environment.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}


// ============================================================
// CUSTOM EXCEPTION MIDDLEWARE
// ============================================================

// Handles unhandled exceptions globally.
//
// Instead of putting try/catch in every controller,
// ExceptionMiddleware catches exceptions and returns
// a consistent API error response.
app.UseMiddleware<ExceptionMiddleware>();


// Redirect HTTP requests to HTTPS.
app.UseHttpsRedirection();
app.UseCors("FrontendPolicy");



// ============================================================
// AUTHENTICATION & AUTHORIZATION
// ============================================================

// Authentication:
// Reads the JWT from the request:
//
// Authorization: Bearer <JWT>
//
// Then validates:
// - Signature
// - Issuer
// - Audience
// - Expiration
//
// If valid, ASP.NET Core creates the authenticated
// ClaimsPrincipal containing the user's claims.
app.UseAuthentication();


// Authorization:
// Checks whether the authenticated user is allowed
// to access the requested endpoint.
//
// For example, an endpoint with [Authorize] requires
// a valid authenticated user.
app.UseAuthorization();


// Map controller routes/endpoints.
app.MapControllers();


// Start the application.
app.Run();