const db = require("../models");
const Pedido = db.pedidos;
const Cliente = db.clientes;
const Op = db.Sequelize.Op;

// Create and Save a new Pedido
exports.create = (req, res) => {
    if (!req.body.id_cliente || !req.body.fecha || !req.body.total) {
        res.status(400).send({
            message: "Faltan datos obligatorios (id_cliente, fecha, total)"
        });
        return;
    }

    const pedido = {
        id_cliente: req.body.id_cliente,
        fecha: req.body.fecha,
        total: req.body.total
    };

    Pedido.create(pedido)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al crear el pedido."
            });
        });
};

// Retrieve all Pedidos
exports.findAll = (req, res) => {
    Pedido.findAll({
        include: [{ model: Cliente }] // para traer datos del cliente también
    })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al obtener los pedidos."
            });
        });
};

// Retrieve a single Pedido by ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Pedido.findByPk(id, {
        include: [{ model: Cliente }]
    })
        .then(data => {
            if (data) res.send(data);
            else res.status(404).send({ message: `Pedido no encontrado con id=${id}` });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al obtener el pedido con id=" + id
            });
        });
};

// Update a Pedido by ID
exports.update = (req, res) => {
    const id = req.params.id;

    Pedido.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Pedido actualizado exitosamente." });
            } else {
                res.send({
                    message: `No se pudo actualizar el pedido con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el pedido con id=" + id
            });
        });
};

// Delete a Pedido by ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Pedido.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Pedido eliminado exitosamente." });
            } else {
                res.send({ message: `No se pudo eliminar el pedido con id=${id}` });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el pedido con id=" + id
            });
        });
};

// Delete all Pedidos
exports.deleteAll = (req, res) => {
    Pedido.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} pedidos fueron eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al eliminar todos los pedidos."
            });
        });
};
