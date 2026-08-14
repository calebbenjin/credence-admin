/**
 * Thrown by `apiFetch` (src/server/api/client.ts) whenever the external API
 * responds with a non-2xx status. Carries the HTTP status and the parsed
 * response body (when present) so callers can branch on them — e.g. a
 * Server Action catching a 404 vs a 500 differently — without re-parsing
 * the original Response themselves.
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}
