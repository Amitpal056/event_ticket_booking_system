const jwt = require("jsonwebtoken");

const generateToken = (userId, userRole) => {
  return jwt.sign(
    {
      userId: userId,
      userRole: userRole,
    },
    process.env.SECRET,
  );
};

module.exports = generateToken;
