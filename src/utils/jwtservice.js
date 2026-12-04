const jwt = require("jsonwebtoken");

class JWT {

  sign = (data) => {
    const secret = process.env.SECRET_KEY;

    if (!secret) {
      throw new Error("SECRET_KEY is missing");
    }

    return jwt.sign(data, secret, {
      expiresIn: "7d"
    });
  };

  verify = (token) => {
    const secret = process.env.SECRET_KEY;

    return jwt.verify(token, secret);
  };

}

module.exports = new JWT();