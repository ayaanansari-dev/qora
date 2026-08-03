module.exports = (req, res, next) => {
  const start = Date.now();

  console.log("====================================");
  console.log(new Date().toISOString());
  console.log(`${req.method} ${req.originalUrl}`);
  console.log(`IP: ${req.ip}`);

  if (req.query && Object.keys(req.query).length > 0) {
    console.log("Query:", req.query);
  }

  if (req.params && Object.keys(req.params).length > 0) {
    console.log("Params:", req.params);
  }

  if (req.body && Object.keys(req.body).length > 0) {
    console.log("Body:", req.body);
  }

  res.on("finish", () => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Time: ${Date.now() - start} ms`);
    console.log("====================================\n");
  });

  next();
};