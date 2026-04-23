// TODO: Implement audit logging middleware
//
// This middleware should run on every mutating request (POST, PUT, DELETE)
// It must capture the following and store it in the audit log:
//   - method (e.g. "POST")
//   - route (e.g. "/users/123")
//   - userId (read from request header "x-user-id", store as null if missing)
//   - requestBody (the parsed request body)
//   - statusCode (the response status code)
//   - durationMs (how long the request took in milliseconds)
//   - timestamp (ISO string of when the request was received)
//
// IMPORTANT: statusCode and durationMs must reflect the completed response.
// The middleware must not delay or block the response to the client.
//
// Once implemented, register this middleware in index.ts (see TODO there)

import { Request, Response, NextFunction } from 'express';
import { auditLog } from '../store/auditLog';

const auditMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: implement
  next();
};

export default auditMiddleware;
