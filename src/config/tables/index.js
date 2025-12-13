const userTable = require("./user.table")

const cerateTables = async (conn) => {
    await userTable(conn);
};

module.exports = cerateTables