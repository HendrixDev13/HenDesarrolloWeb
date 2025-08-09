const { status } = require("express/lib/response");
module.exports = (sequelize, DataTypes) => {
  const Producto = sequelize.define('Producto', {
    id_producto: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: DataTypes.STRING,
    precio: DataTypes.FLOAT,
    stock: DataTypes.INTEGER
  }, {
    tableName: 'productos',
    timestamps: false
  });
  return Producto;
};