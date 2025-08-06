const { DataTypes } = require("sequelize");
const sequelize = require('../config/db');

const Empleado = sequelize.define('Empleado', {
    id_personal: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: DataTypes.STRING,
    apellido: DataTypes.STRING,
    dni: DataTypes.STRING,
    genero: DataTypes.STRING,
    cargo: DataTypes.STRING,
    fecha_ingreso: DataTypes.DATEONLY,
    estatus: DataTypes.STRING,
    foto: DataTypes.STRING
}, {
    tableName: 'empleados',
    timestamps: false
});

module.exports = Empleado;