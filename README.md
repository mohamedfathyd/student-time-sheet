# Smart Student Timesheet (Angular)

Minimal Angular project scaffold implementing:
- Postman mock API consumption
- Facade pattern (StudentFacade)
- Strategy pattern for data layer (Mock vs HTTP)
- Lazy-loaded StudentModule
- Components without direct HTTP calls

## Run
1. `npm install`
2. `ng serve`
3. Visit `http://localhost:4200` and go to the Student page.

## Notes
- Set `environment.useHttpStrategy` to `true` and set `environment.apiBase` to your Postman mock URL to call real API.
- Postman mock must accept POST `/api/student/schedule` with header `sessionID` and body `{ id: "S1001" }`.
