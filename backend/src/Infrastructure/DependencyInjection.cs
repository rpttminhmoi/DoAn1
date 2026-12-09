using CodeForge.Application.Abstractions;
using CodeForge.Infrastructure.Judging;
using CodeForge.Infrastructure.Persistence;
using CodeForge.Infrastructure.Persistence.Seed;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace CodeForge.Infrastructure;

public static class DependencyInjection
{
    public const string ConnectionStringName = "Default";

    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration config)
    {
        // May be null at design time (dotnet ef migrations add); Program checks it before serving requests.
        var connectionString = config.GetConnectionString(ConnectionStringName);

        services.AddDbContext<AppDbContext>(options => options
            .UseNpgsql(connectionString)
            .UseSnakeCaseNamingConvention());
        services.AddScoped<IAppDbContext>(sp => sp.GetRequiredService<AppDbContext>());
        services.AddScoped<DbSeeder>();
        services.AddSingleton<IJudgeClient, DockerJudgeClient>();

        return services;
    }
}
