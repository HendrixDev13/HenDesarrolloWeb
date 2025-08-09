const { status } = require("express/lib/response");

module.exports = (sequelize, DataTypes) => {
  const Pedido = sequelize.define('Pedido', {
    id_pedido: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_cliente: DataTypes.INTEGER,
    fecha: DataTypes.DATE,
    total: DataTypes.FLOAT
  }, {
    tableName: 'pedidos',
    timestamps: false
  });
  return Pedido;
};
