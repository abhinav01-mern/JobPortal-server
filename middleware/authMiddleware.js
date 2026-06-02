
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  console.log("================================");
  console.log("AUTH HEADER:", req.headers.authorization);

  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      console.log("TOKEN:", token);

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      console.log("DECODED:", decoded);

      req.userId = decoded.id;

      return next();

    } catch (error) {
      console.log("JWT ERROR:", error.message);

      return res.status(401).json({
        message: "Not Authorized",
      });
    }
  }

  console.log("NO TOKEN FOUND");

  return res.status(401).json({
    message: "No Token",
  });
};

module.exports = protect;