using CodeForge.Application.Abstractions;

namespace CodeForge.Application.Common;

public static class Ownership
{
    /// <summary>Admin can edit everything; others only what they own.</summary>
    public static bool CanEdit(this ICurrentUser user, Guid ownerId) =>
        user.IsAdmin || (user.Id is { } id && id == ownerId);
}
