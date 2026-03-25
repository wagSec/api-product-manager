const jwt = require("jsonwebtoken");
const { unauthorized } = require("../utils/http-errors");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(unauthorized("token não enviado"));
  }

  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return next(unauthorized("formato de token inválido"));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    next(unauthorized("token inválido ou expirado"));
  }
}

module.exports = {
  authMiddleware,
};
