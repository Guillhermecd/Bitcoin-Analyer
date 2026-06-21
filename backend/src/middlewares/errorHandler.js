/** Middleware central de erros: deve ser o último registrado em app.js. */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ success: false, error: err.message });
};

export default errorHandler;
