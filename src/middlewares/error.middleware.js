function notFound(req, res, next) {
  res.status(404).json({
    message: "rota não encontrada",
  });
}

function errorHandler(error, req, res, next) {
  const status = error.statusCode || 500;
  res.status(status).json({
    message: error.message || "erro interno do servidor",
  });
}

module.exports = {
  notFound,
  errorHandler,
};
