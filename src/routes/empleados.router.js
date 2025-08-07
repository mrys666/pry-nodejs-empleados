const express = require('express');
const router = express.Router();
const controller = require("../controllers/empleados.controller");
const upload = require('../utils/multer');

router.get('/', controller.indexEmpleados);
router.get('/tabla', controller.getEmpleadosTabla);
router.get('/tarjetas', controller.getEmpleadosTarjetas);
router.post('/agregar', upload.single('foto'), controller.agregarEmpleado);
router.post('/editar/:id', upload.single('foto'), controller.editarEmpleado);
router.post('/eliminar/:id', controller.eliminarEmpleado);

module.exports = router;