const express = require("express")
const path = require("path");
const layouts = require('express-ejs-layouts');
const methodOverride = require('method-override');

const app = express();

app.use(methodOverride("_method"));

// Configuraciones EJS y Layouts
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));
app.set("layout", "layouts/layout");
app.use(layouts);
app.use(express.urlencoded({ extended: false }));

// Archivos estaticos
app.use(express.static(path.join(__dirname, "public")));

// Rutas
app.use("/", require('./src/routes/main.router'));
app.use('/empleados', require('./src/routes/empleados.router'));


const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
