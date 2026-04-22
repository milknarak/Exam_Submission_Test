# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Backend (.NET 8 Web API):
- Run: `cd backend/Exam.Api && dotnet run` — serves on `http://localhost:5000`
- Build: `dotnet build` (from repo root or `backend/Exam.Api`)
- Solution: `Exam_Submission_Test.sln` at repo root

Frontend (Angular 20):
- Run: `cd frontend && ng serve` (requires global `@angular/cli`)
- There is no lint/test tooling configured.

No test projects exist on either side.

## Architecture

Two-tier app: Angular SPA → REST calls → ASP.NET Core controller backed by an **in-process static list**. There is no database, no persistence layer, no DI for data — state lives in a `static List<Question> db` on the controller and is lost on every restart.

### Backend ([backend/Exam.Api/](backend/Exam.Api/))
- [Program.cs](backend/Exam.Api/Program.cs): minimal hosting. Registers controllers and a permissive CORS policy named `"all"` (`AllowAnyOrigin/Header/Method`) applied globally. No HTTPS redirection, no Swagger, no auth.
- [Controllers/QuestionsController.cs](backend/Exam.Api/Controllers/QuestionsController.cs): the whole API surface.
  - `GET  /api/questions` — returns list ordered by `No`.
  - `POST /api/questions` — body shape is `CreateQuestionRequest { Title, Answer1..Answer4 }`. Backend merges `Answer1..Answer4` into a single `Choices: List<string>` on the stored `Question`. Request shape (flat Answer1..4) and response shape (array `choices`) are intentionally different — don't "normalize" one side without the other.
  - `DELETE /api/questions/{id}` — removes by Guid, then **renumbers the remaining `No` values sequentially starting at 1**. This resequencing is a product requirement ("Re-running Number after delete" per README), not an accident — preserve it if you refactor.
- Model and request DTOs are declared in the same file as the controller.

### Frontend ([frontend/src/app/](frontend/src/app/))
- Standalone-component style Angular with routing only (no `AppModule`). Two routes in [app.routes.ts](frontend/src/app/app.routes.ts):
  - `''` → `QuestionListComponent` (list + delete + navigate-to-create)
  - `create` → `QuestionCreateComponent` (reactive form, posts then navigates back)
- [services/question.service.ts](frontend/src/app/services/question.service.ts) is the only HTTP layer. The API base URL `http://localhost:5000/api/questions` is **hard-coded** here — change it in one place if the backend port/host moves.
- The form fields (`title`, `answer1..answer4`) are the POST payload verbatim — the backend DTO matches case-insensitively via default model binding.

### Bootstrap wiring
- [main.ts](frontend/src/main.ts) → [app.component.ts](frontend/src/app/app.component.ts) (root with `<router-outlet>`) → [app.config.ts](frontend/src/app/app.config.ts) provides `provideRouter(routes)` + `provideHttpClient()`.
- All page components are **standalone** and must declare their own `imports` (e.g. `CommonModule` for `*ngFor`, `ReactiveFormsModule` for `formControlName`). Don't add them back to an `NgModule`.
- `npm install` is required before `ng serve` — dependencies are declared but not vendored.

## Conventions observed in existing code
- Files are written in a dense, minimal-whitespace style (compact `var builder=...` lines, no blank lines between members). Match this style when editing existing files; don't reformat them into a more conventional layout unless asked.
- UI button labels are Thai (`เพิ่มข้อสอบ`, `ลบ`, `บันทึก`, `ยกเลิก`) — keep Thai strings intact when editing templates.
