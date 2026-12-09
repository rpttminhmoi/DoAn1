namespace CodeForge.Application.Judging;

public static class OutputComparer
{
    public static bool Matches(string actual, string expected) =>
        string.Equals(Normalize(actual), Normalize(expected), StringComparison.Ordinal);

    private static string Normalize(string value) =>
        string.Join('\n', value.Replace("\r\n", "\n")
            .Split('\n').Select(line => line.TrimEnd())).TrimEnd('\n');
}
