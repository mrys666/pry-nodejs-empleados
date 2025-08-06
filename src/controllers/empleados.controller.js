const fs = require('fs');
const path = require('path');
const Empleado = require('../models/Empleado');

const indexEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.findAll();
        res.render('empleados/index', { empleados })
    } catch (error) {
        console.error(error)
        res.status(500).send('Error al obtener empleados');
    }
}

const getEmpleadosTabla = async (req, res) => {
    try {
        const empleados = await Empleado.findAll();
        res.render('empleados/tabla-empleados', { empleados })
    } catch (error) {
        console.error(error)
        res.status(500).send('Error al obtener empleados');
    }
}

const getEmpleadosTarjetas = async (req, res) => {
    try {
        const empleados = await Empleado.findAll();
        res.render('empleados/tarjetas-empleados', { empleados })
    } catch (error) {
        console.error(error)
        res.status(500).send('Error al obtener empleados');
    }
}

const agregarEmpleado = async (req, res) => {
    console.log(req.body);
    try {
        const { nombre, apellido, dni, genero, cargo, fecha_ingreso, estatus } = req.body;
        const foto = req.file ? `/uploads/${req.file.filename}` : null;

        await Empleado.create({ nombre, apellido, dni, genero, cargo, fecha_ingreso, estatus, foto });
        res.redirect('/empleados/tabla');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al agregar empleado')
    }
}
const editarEmpleado = async (req, res) => {
    console.log(req.params)
    try {
        const { id } = req.params;
        const { nombre, apellido, dni, genero, cargo, fecha_ingreso, estatus } = req.body;
        let updateData = { nombre, apellido, dni, genero, cargo, fecha_ingreso, estatus };

        if (req.file) {
            updateData.foto = `/uploads/${req.file.filename}`;
        }
        await Empleado.update(updateData, { where: { id_personal: id } });
        res.redirect('/empleados/tabla');
    } catch (error) {
        console.log(err);
        res.status(500).send('Error al editar empleado')
    }
}
const eliminarEmpleado = async (req, res) => {
    const { id } = req.params;
    try {
        const empleado = await Empleado.findByPk(id);
        if (!empleado) {
            return res.status(404).send('Empleado no encontrado');
        }
        if (empleado.foto) {
            const rutaImagen = path.join(__dirname, '../../public', empleado.foto);
            console.log(rutaImagen)
            if (fs.existsSync(rutaImagen)) {
                fs.unlinkSync(rutaImagen)
            }
        }
        await empleado.destroy()
        res.redirect('/empleados/tabla')
    } catch (error) {
        console.error('Error al eliminar empleado: ', error);
        res.status(500).send('Error al eliminar empleado');
    }
}



module.exports = {
    indexEmpleados,
    getEmpleadosTabla,
    getEmpleadosTarjetas,
    agregarEmpleado,
    editarEmpleado,
    eliminarEmpleado
}