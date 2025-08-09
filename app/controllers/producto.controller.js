const db = require("../models");
const Producto = db.productos;
const Op = db.Sequelize.Op;

// Crear un nuevo producto
exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "¡Por favor ingrese un nombre!"
        });
        return;
    }

    const producto = {
        nombre: req.body.nombre,
        precio: req.body.precio,
        stock: req.body.stock
    };

    Producto.create(producto)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el producto."
            });
        });
};

// Obtener todos los productos
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Producto.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al obtener los productos."
            });
        });
};

// Obtener un solo producto por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Producto.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró el producto con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar el producto con id=" + id
            });
        });
};

// Actualizar un producto por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Producto.update(req.body, {
        where: { id_producto: id }  // CORREGIDO
    })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Producto actualizado exitosamente." });
            } else {
                res.send({
                    message: `No se pudo actualizar el producto con id=${id}. Puede que no se haya encontrado o que el cuerpo esté vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el producto con id=" + id
            });
        });
};

// Eliminar un producto por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Producto.destroy({
        where: { id_producto: id }  // CORREGIDO
    })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Producto eliminado exitosamente." });
            } else {
                res.send({
                    message: `No se pudo eliminar el producto con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el producto con id=" + id
            });
        });
};

// Eliminar todos los productos
exports.deleteAll = (req, res) => {
    Producto.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} productos fueron eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al eliminar todos los productos."
            });
        });
};
