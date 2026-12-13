# Local Run Configuration Design

## Intent

Make a fresh checkout easier to configure and run as the existing ASP.NET MVC 5 application, without changing the developer's ignored local configuration.

## Goals

- Complete `E_Commerce.Web/Web.config.example` with the SQL Server `.` connection string and the ASP.NET MVC / Entity Framework settings needed by this .NET Framework 4.8 application.
- Keep Cloudinary and SMTP values as placeholders; do not add credentials.
- Retain the current EF6 Code First behavior and avoid maintaining a separate SQL schema script.
- Preserve the existing ignored `E_Commerce.Web/Web.config`.

## Non-goals

- Add migrations, schema scripts, or seed data.
- Change application behavior or add external-service integrations.
- Change the chosen database target to LocalDB.

## Approaches

- **Complete the example config (recommended):** gives new checkouts a usable, non-secret template that matches the current SQL Server target and runtime. It avoids overwriting local credentials.
- **Add a standalone SQL setup script:** rejected because there are no existing migrations or scripts, and a second schema definition could drift from the EF model.
- **Switch the example to LocalDB:** rejected because the user chose to keep SQL Server `.`.

## Constraints and validation

- The solution builds with Visual Studio MSBuild when `VSToolsPath` points at the installed Visual Studio WebApplications targets; plain `dotnet build` does not locate those targets automatically.
- The SQL connection could not be verified in this environment. LocalDB failed to start, and the selected SQL Server `.` endpoint was not reached.
- After editing, validate the example as well-formed XML and rebuild the solution with Visual Studio MSBuild.

## Open questions

None. The developer still needs SQL Server `.` available locally and valid Cloudinary/SMTP settings to use those integrations.
