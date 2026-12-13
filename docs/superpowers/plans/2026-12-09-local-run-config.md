# Local Run Configuration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the tracked example configuration usable for local startup of the existing ASP.NET MVC 5 application without storing credentials.

**Architecture:** Complete `E_Commerce.Web/Web.config.example` with the selected SQL Server `.` connection string and required ASP.NET MVC / EF6 settings. Preserve the ignored local `Web.config`; leave Cloudinary and SMTP values as placeholders.

**Tech Stack:** ASP.NET MVC 5, .NET Framework 4.8, Entity Framework 6, XML configuration.

**Spec:** `docs/superpowers/specs/2026-12-09-local-run-config-design.md`

## Global Constraints

- Keep the SQL target as SQL Server `.`.
- Do not add credentials or modify the ignored local `E_Commerce.Web/Web.config`.
- Retain EF6 Code First behavior; do not add a separate schema script.
- Keep the application on ASP.NET MVC 5 / .NET Framework 4.8.

## Review Focus

- Missing `E_CommerceConnection` prevents DbContext startup; assert its provider and connection target in the example.
- Incomplete ASP.NET or EF6 sections can prevent startup; parse the complete example as XML and verify those sections exist.
- Real external-service credentials must not enter source control; assert the Cloudinary and SMTP entries remain placeholders.
- Local user configuration must remain untouched; verify `E_Commerce.Web/Web.config` is not modified.
- Standard `dotnet build` may miss Visual Studio Web targets; validate with Visual Studio MSBuild and its WebApplications `VSToolsPath`.

---

### Task 1: Complete the local Web.config example

**Files:**
- Modify: `E_Commerce.Web/Web.config.example`
- Preserve: ignored local `E_Commerce.Web/Web.config`

**Interfaces:**
- Produces a complete copyable ASP.NET MVC 5 / EF6 config template with connection string name `E_CommerceConnection`.

- [ ] **Step 1: Complete the example configuration**

Add the SQL Server `.` connection string, retain the existing safe Cloudinary/SMTP placeholders, and include the ASP.NET MVC 5 / .NET Framework 4.8 and EF6 configuration sections needed by this project. Do not copy secret values from local config.

- [ ] **Step 2: Validate the example**

Parse `E_Commerce.Web/Web.config.example` as XML and verify `E_CommerceConnection`, `System.Data.SqlClient`, required `system.web` and `entityFramework` sections, and placeholder-only Cloudinary/SMTP values.

- [ ] **Step 3: Build the solution**

Run Visual Studio MSBuild for `Website_E_Commerce.sln` in Debug configuration, with `VSToolsPath` pointing to the installed Visual Studio `WebApplications` targets.

Expected: all six projects build successfully.

- [ ] **Step 4: Confirm local configuration is unchanged**

Run `git status --short` and confirm `E_Commerce.Web/Web.config` is not modified.
