function logger(req, res, next) {
  console.log("Request came:", req.method, req.url);
  next();
}

module.exports = logger;