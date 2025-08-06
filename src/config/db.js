const { Sequelize } = require("sequelize");

const sequelize = new Sequelize('empleados_db', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = sequelize;