using CodeForge.Application.Common.Exceptions;
using CodeForge.Application.Problems;
using CodeForge.Application.Problems.Dtos;
using CodeForge.Application.Tests.TestSupport;
using CodeForge.Domain.Enums;

namespace CodeForge.Application.Tests.Problems;

public class ProblemServiceTests
{
    [Fact]
    public async Task GetByCode_ReturnsOnlySampleTestCases()
    {
        await using var db = await TestDb.CreateSeededAsync();

        var problem = await new ProblemService(db, FakeCurrentUser.Learner).GetByCodeAsync("sum2", null, CancellationToken.None);

        Assert.Equal("SUM2", problem.Code);
        Assert.Equal(2, problem.SampleTestCases.Count);
        Assert.All(problem.SampleTestCases, t => Assert.True(t.IsSample));
    }

    [Fact]
    public async Task GetByCode_ThrowsNotFound_ForHiddenProblem_WhenViewerIsLearner()
    {
        await using var db = await TestDb.CreateSeededAsync();
        var sum2 = await db.Problems.FindAsync(SeedIds.Sum2Problem);
        sum2!.IsPublic = false;
        await db.SaveChangesAsync();

        await Assert.ThrowsAsync<NotFoundException>(() =>
            new ProblemService(db, FakeCurrentUser.Learner).GetByCodeAsync("SUM2", null, CancellationToken.None));
    }

    [Fact]
    public async Task GetByCode_ReturnsLinkedLessonContext_FromPublishedCourse()
    {
        await using var db = await TestDb.CreateSeededAsync();

        var problem = await new ProblemService(db, FakeCurrentUser.Learner).GetByCodeAsync("HELLO", null, CancellationToken.None);

        Assert.NotNull(problem.LinkedLessonContext);
        Assert.Equal(SeedIds.CppLesson1, problem.LinkedLessonContext.LessonId);
        Assert.Equal(1, problem.LinkedLessonContext.LessonPosition);
    }

    [Fact]
    public async Task GetPublic_FiltersByDifficultyAndTag()
    {
        await using var db = await TestDb.CreateSeededAsync();
        var service = new ProblemService(db, FakeCurrentUser.Guest);

        var hard = await service.GetPublicAsync(new ProblemQuery { Difficulty = Difficulty.Hard }, CancellationToken.None);
        var strings = await service.GetPublicAsync(new ProblemQuery { Tag = "Chuỗi" }, CancellationToken.None);

        Assert.Equal(["TWOSUM"], hard.Items.Select(p => p.Code));
        Assert.Equal(["PALIN"], strings.Items.Select(p => p.Code));
    }

    [Fact]
    public async Task GetPublic_FiltersSolvedForCurrentUser()
    {
        await using var db = await TestDb.CreateSeededAsync();
        await TestDb.AddAcceptedSubmissionAsync(db, SeedIds.Learner, SeedIds.HelloProblem);
        var service = new ProblemService(db, FakeCurrentUser.Learner);

        var solved = await service.GetPublicAsync(new ProblemQuery { Status = "solved" }, CancellationToken.None);
        var unsolved = await service.GetPublicAsync(new ProblemQuery { Status = "unsolved", PageSize = 2 }, CancellationToken.None);

        Assert.Equal(["HELLO"], solved.Items.Select(p => p.Code));
        Assert.True(solved.Items[0].IsSolved);
        Assert.Equal(6, unsolved.Total);
        Assert.Equal(2, unsolved.Items.Count);
    }
}
