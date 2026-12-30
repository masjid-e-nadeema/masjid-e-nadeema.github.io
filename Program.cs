var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

// Permanent APK Download Route
app.MapGet("/download-apk", () =>
{
    var path = Path.Combine(
        app.Environment.WebRootPath,
        "downloads",
        "Masjid-e-Nadeema.apk"
    );

    if (!File.Exists(path))
    {
        return Results.NotFound("APK file not found.");
    }

    return Results.File(
        path,
        "application/vnd.android.package-archive",
        "Masjid-e-Nadeema.apk"
    );
});

app.Run();