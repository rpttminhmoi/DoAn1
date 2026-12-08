using System.Security.Claims;
using CodeForge.Application.Abstractions;
using CodeForge.Domain.Enums;
using Microsoft.IdentityModel.JsonWebTokens;

namespace CodeForge.Api.Auth;

/// <summary>Reads the caller from the validated JWT ("sub" and "role" claims).</summary>
public class CurrentUser(IHttpContextAccessor accessor) : ICurrentUser
{
    private ClaimsPrincipal? Principal =>
        accessor.HttpContext?.User is { Identity.IsAuthenticated: true } user ? user : null;

    public Guid? Id =>
        Guid.TryParse(Principal?.FindFirstValue(JwtRegisteredClaimNames.Sub), out var id) ? id : null;

    public UserRole? Role =>
        Enum.TryParse<UserRole>(Principal?.FindFirstValue("role"), out var role) ? role : null;
}
