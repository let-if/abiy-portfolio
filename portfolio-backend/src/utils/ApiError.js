export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
  static badRequest(m = 'Bad request') { return new ApiError(400, m); }
  static unauthorized(m = 'Unauthorized') { return new ApiError(401, m); }
  static notFound(m = 'Not found') { return new ApiError(404, m); }
}
