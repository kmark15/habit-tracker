using HabitTrackerBE.Models;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace HabitTrackerBE.Helpers
{
    public class JwtHelper
    {
        // IConfiguration is used to read JWT settings
        // such as Key, Issuer and Audience from appsettings.json.
        private readonly IConfiguration _config;

        public JwtHelper(IConfiguration config)
        {
            _config = config;
        }

        // Generates a JWT token for the authenticated user.
        // This method is called after successful login.
        public string GenerateToken(User user)
        {
            // Claims are pieces of information about the logged-in user
            // that we want to store inside the JWT.
            //
            // NameIdentifier -> stores the User Id.
            // Email          -> stores the User Email.
            //
            // Later, we can retrieve the User Id from the JWT using:
            // User.FindFirstValue(ClaimTypes.NameIdentifier)
            var claims = new[]
            {
                new Claim(
                    ClaimTypes.NameIdentifier,
                    user.Id.ToString()
                ),

                new Claim(
                    ClaimTypes.Email,
                    user.Email
                )
            };

            // Get the secret key from configuration.
            // The same key will be used by ASP.NET Core to validate
            // the JWT signature when the client sends the token back.
            //
            // SymmetricSecurityKey means the same secret key is used
            // for both signing and validating the token.
            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["Jwt:Key"])
            );

            // Define how the JWT should be digitally signed.
            //
            // HmacSha256 ensures that if someone modifies the token,
            // the signature will no longer be valid.
            var creds = new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256
            );

            // Create the JWT token.
            var token = new JwtSecurityToken(
                // Identifies who issued/created the token.
                issuer: _config["Jwt:Issuer"],

                // Identifies who the token is intended for.
                audience: _config["Jwt:Audience"],

                // User information stored inside the token.
                claims: claims,

                // Token will expire after 1 day.
                // Using UtcNow is generally preferred for server-side
                // authentication to avoid timezone-related issues.
                expires: DateTime.UtcNow.AddDays(1),

                // Digital signature used to protect the token from tampering.
                signingCredentials: creds
            );

            // Convert the JwtSecurityToken object into the actual
            // JWT string that is returned to the client.
            //
            // The frontend will send this token in future requests as:
            //
            // Authorization: Bearer <token>
            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}