# Dataspecc Audit Task

## Running the app

From the repo root:
```bash
npm install   # installs all workspaces
npm run dev   # starts backend (4000) and frontend (3000) concurrently
```

Or individually:
```bash
npm run dev:backend
npm run dev:frontend
```

- Backend: http://localhost:4001
- Frontend: http://localhost:3001

---

## Your Task

You have 20 minutes to complete 4 TODOs:

**1. Audit middleware (`backend/src/middleware/audit.ts`)**
Every mutating request (POST, PUT, DELETE) should be automatically logged. Implement the middleware and register it in `src/index.ts`.

**2. Audit query endpoint (`GET /audit`)**
Filter the audit log by userId, action, date range. Return paginated results.

**3. Audit summary endpoint (`GET /audit/summary`)**
Aggregate the log data into a summary object.

**4. Wire the frontend (`frontend/app/dashboard/components/AuditSection.tsx`)**
Connect the filter form and pagination to the backend endpoints. Display results in the existing table and summary cards.

---

## Acceptance criteria

- Creating/updating/deleting a user automatically appears in the audit log
- Filters work correctly in combination
- Summary stats are accurate
- The frontend table updates when filters are applied or page changes

---

## Notes

- You may use any AI tools
- Do not install new packages
- The users API is complete — do not modify it
- Test your work with the curl commands below

---

## Test commands

```bash
# Create some audit events first
curl -X POST http://localhost:4001/users \
  -H "Content-Type: application/json" \
  -H "x-user-id: u1" \
  -d '{"name":"Test","email":"test@test.com","role":"member"}'

curl -X PUT http://localhost:4001/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated"}'

curl -X DELETE http://localhost:4001/users/2 \
  -H "x-user-id: u2"

# Then query the audit log
curl http://localhost:4001/audit
curl "http://localhost:4001/audit?userId=u1"
curl http://localhost:4001/audit/summary
```
