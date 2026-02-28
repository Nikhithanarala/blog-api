const { getLoggedInUser } = require("../controllers/authController");

module.exports = function (req, res, next) {
  const user = getLoggedInUser();

  if (!user) {
    return res.status(401).json({ message: "Please login first" });
  }

  req.user = user;
  next();
};