using CodeForge.Application.Abstractions;
using CodeForge.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace CodeForge.Application.Courses;

/// <summary>
/// Lesson order, completion and sequential locking, shared by the course, lesson and problem services.
/// Lessons with problems require an AC submission. Theory lessons use manual progress.
/// </summary>
public static class CourseOutline
{
    public static Task<List<OutlineLesson>> GetLessonsAsync(IAppDbContext db, Guid courseId, CancellationToken ct) =>
        db.Lessons.AsNoTracking()
            .Where(l => l.Chapter.CourseId == courseId)
            .OrderBy(l => l.Chapter.OrderIndex).ThenBy(l => l.Chapter.Id).ThenBy(l => l.OrderIndex).ThenBy(l => l.Id)
            .Select(l => new OutlineLesson(
                l.Id,
                l.ChapterId,
                l.Title,
                l.VideoUrl,
                l.ProblemId,
                l.Problem != null ? l.Problem.Code : null,
                l.Problem != null ? l.Problem.Title : null,
                l.OrderIndex))
            .ToListAsync(ct);

    /// <summary>Problem ids the user has solved (at least one finished AC submission). Empty for guests.</summary>
    public static IQueryable<Guid> SolvedProblemIds(IAppDbContext db, Guid? userId) =>
        db.Submissions
            .Where(s => userId != null && s.UserId == userId && s.Status == SubmissionStatus.Done && s.Verdict == Verdict.AC)
            .Select(s => s.ProblemId);

    public static async Task<HashSet<Guid>> GetCompletedLessonIdsAsync(
        IAppDbContext db,
        Guid? userId,
        IReadOnlyCollection<(Guid LessonId, Guid? ProblemId)> lessons,
        CancellationToken ct)
    {
        if (userId is not { } uid || lessons.Count == 0)
            return [];

        var theoryLessonIds = lessons.Where(l => l.ProblemId == null).Select(l => l.LessonId).ToList();
        var problemIds = lessons.Where(l => l.ProblemId.HasValue).Select(l => l.ProblemId!.Value).Distinct().ToList();

        var completed = theoryLessonIds.Count == 0
            ? []
            : await db.LessonProgress.AsNoTracking()
                .Where(p => p.UserId == uid && theoryLessonIds.Contains(p.LessonId))
                .Select(p => p.LessonId)
                .ToListAsync(ct);

        var solved = problemIds.Count == 0
            ? []
            : await SolvedProblemIds(db, uid).Where(id => problemIds.Contains(id)).Distinct().ToListAsync(ct);

        var result = completed.ToHashSet();
        foreach (var (lessonId, problemId) in lessons)
        {
            if (problemId is { } pid && solved.Contains(pid))
                result.Add(lessonId);
        }
        return result;
    }

    public static Task<HashSet<Guid>> GetCompletedLessonIdsAsync(
        IAppDbContext db, Guid? userId, IReadOnlyList<OutlineLesson> lessons, CancellationToken ct) =>
        GetCompletedLessonIdsAsync(db, userId, lessons.Select(l => (l.Id, l.ProblemId)).ToList(), ct);

    /// <summary>With sequential lock, every lesson after the first incomplete one is locked.</summary>
    public static HashSet<Guid> GetLockedLessonIds(IReadOnlyList<OutlineLesson> lessons, IReadOnlySet<Guid> completed)
    {
        var locked = new HashSet<Guid>();
        var previousCompleted = true;
        foreach (var lesson in lessons)
        {
            if (!previousCompleted)
                locked.Add(lesson.Id);
            previousCompleted = previousCompleted && completed.Contains(lesson.Id);
        }
        return locked;
    }

    public static int ProgressPercent(int completed, int total) =>
        total == 0 ? 0 : (int)Math.Round(completed * 100.0 / total, MidpointRounding.AwayFromZero);

    /// <summary>Position (1-based) and neighbours of a lesson in the flat list.</summary>
    public static LessonNeighbours FindNeighbours(IReadOnlyList<OutlineLesson> lessons, Guid lessonId)
    {
        var index = -1;
        for (var i = 0; i < lessons.Count; i++)
        {
            if (lessons[i].Id == lessonId)
            {
                index = i;
                break;
            }
        }

        var prev = index > 0 ? lessons[index - 1] : null;
        var next = index >= 0 && index < lessons.Count - 1 ? lessons[index + 1] : null;
        return new LessonNeighbours(index + 1, lessons.Count, prev, next);
    }
}
