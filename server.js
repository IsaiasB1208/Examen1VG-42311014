const express = require("express");
const sequelize = require("./config/database");
const empleadoRoutes = require("./routes/empleadoRutas");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(empleadoRoutes);

sequelize.sync()
  .then(() => {
    console.log("Base de datos conectada");
    app.listen(process.env.PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => console.error("Error de conexión:", err));
