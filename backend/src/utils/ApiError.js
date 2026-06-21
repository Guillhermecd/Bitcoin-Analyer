/** Erro de aplicação com status HTTP associado, lançado pelos services e tratado pelo errorHandler. */
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

export default ApiError;
