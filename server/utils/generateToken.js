// Signs the user identifier and role used by the auth and admin middleware.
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
