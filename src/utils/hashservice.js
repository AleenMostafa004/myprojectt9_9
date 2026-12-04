const bcrypt = require("bcrypt");

class Hash {
  hash = async (password) => {
    return await bcrypt.hash(password, 10);
  };

  compare = async (password, dbpassword) => {
    return await bcrypt.compare(password, dbpassword);
  };
}

module.exports = new Hash();