using CodeForge.Application.Abstractions;
using CodeForge.Application.Auth.Dtos;
using CodeForge.Application.Common;
using CodeForge.Application.Common.Exceptions;
using CodeForge.Domain.Entities;
using CodeForge.Domain.Enums;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace CodeForge.Application.Auth;

public class AuthService(
    IAppDbContext db,
    IPasswordHasher<User> hasher,
    JwtTokenGenerator tokens,
    ICurrentUser currentUser)
{
    public async Task<AuthResponse> RegisterAsync(RegisterRequest request, CancellationToken ct)
    {
        var email = NormalizeEmail(request.Email);
        if (await db.Users.AnyAsync(u => u.Email == email, ct))
            throw new ConflictException(ErrorMessages.EmailAlreadyUsed);

        var displayName = string.IsNullOrWhiteSpace(request.DisplayName)
            ? email.Split('@')[0]
            : request.DisplayName.Trim();

        var user = new User { Email = email, DisplayName = displayName, Role = UserRole.Learner };
        user.PasswordHash = hasher.HashPassword(user, request.Password);

        db.Users.Add(user);
        await db.SaveChangesAsync(ct);

        return new AuthResponse(tokens.Create(user), UserResponse.From(user));
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request, CancellationToken ct)
    {
        var email = NormalizeEmail(request.Email);
        var user = await db.Users.FirstOrDefaultAsync(u => u.Email == email, ct);
        if (user is null)
            throw new UnauthorizedException(ErrorMessages.InvalidCredentials);

        var result = hasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        if (result == PasswordVerificationResult.Failed)
            throw new UnauthorizedException(ErrorMessages.InvalidCredentials);

        if (result == PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = hasher.HashPassword(user, request.Password);
            await db.SaveChangesAsync(ct);
        }

        return new AuthResponse(tokens.Create(user), UserResponse.From(user));
    }

    public async Task<UserResponse> GetMeAsync(CancellationToken ct)
    {
        var id = currentUser.Id ?? throw new UnauthorizedException(ErrorMessages.NotLoggedIn);
        var user = await db.Users.AsNoTracking()
            .Where(u => u.Id == id)
            .Select(u => new UserResponse(u.Id, u.Email, u.DisplayName, u.Role, u.CreatedAt))
            .FirstOrDefaultAsync(ct);

        // A valid token for a deleted user is treated as "not logged in" so the frontend signs out.
        return user ?? throw new UnauthorizedException(ErrorMessages.UserNotFound);
    }

    private static string NormalizeEmail(string email) => email.Trim().ToLowerInvariant();
}
