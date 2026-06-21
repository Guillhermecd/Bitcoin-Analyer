/** Envolve um handler async, encaminhando qualquer erro para o errorHandler via next(). */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
