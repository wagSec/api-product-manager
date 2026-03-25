function createError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function badRequest(message) {
  return createError(400, message);
}

function unauthorized(message) {
  return createError(401, message);
}

function notFound(message) {
  return createError(404, message);
}

module.exports = {
  createError,
  badRequest,
  unauthorized,
  notFound,
};
