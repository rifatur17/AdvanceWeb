# AIUB Course Registration System

**Rifatur Rahman** · **23-50462-1**
Advanced Programming in Web Technologies — Final Lab Task 1

## Run

Requires Node.js 20.9 or later and npm.

```powershell
cd "C:\Test\AdvanceWeb\final lab task 1"
npm ci
npm run dev
```

Open http://localhost:3000/registration. If port 3000 is in use, follow the URL printed by Next.js.

```powershell
npm run lint
npm run build
npm start
```

## Submission structure

- `code/registration/`: the complete registration source in the lab's requested submission location.
- `app/registration/`: small route adapters that export those same components, so this folder also runs as a standalone Next.js application without duplicating the implementation.
- `app/layout.tsx`, `app/globals.css`, `app/page.tsx`: shared document, styling, and the entry redirect.
- `screenshots/`: the named screenshots from the lab's test sequence.

The Home, Courses, and Course Detail pages are Server Components. The Register page is a Client Component with typed `CourseRow` and `RegisteredList` components, `useState`, and immutable updates.

## Routes

| Route | Page |
| --- | --- |
| `/registration` | Student information, rules, and Start Registration |
| `/registration/courses` | All 11 offered courses and their starting seat counts |
| `/registration/courses/CSC-2211` | Example dynamic detail page with missing prerequisite |
| `/registration/register` | Interactive Take and Drop workflow |

Unknown course codes show the custom 404 page. All page navigation uses Next.js `Link`.

## Registration behavior

Take validates duplicate registration, completed prerequisites, available seats, and the 17-credit limit, in that order. Successful registration increases enrollment; Drop returns the seat and reduces credits. Only the most recent result is displayed.

The supplied course data and completed-course list are unchanged. The sample student's name and ID are replaced with the submission author's details. Registering a course does not mark its prerequisite as passed. Registration state lives in memory and resets on refresh or when the Register page is reopened; the other pages display the starter seat counts, as the lab specifies. There is no database or login service in this task.
