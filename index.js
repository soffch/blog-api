// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Importar rutas
const articuloRoutes = require("./routes/articulo");

// Usar rutas
app.use("/api/articulos", articuloRoutes);  

// Conexión MongoDB
mongoose.connect("mongodb://localhost:27017/blog_db")
  .then(() => console.log("Conectado a MongoDB"))
  .catch(err => console.error("Error de conexión:", err));

// Servidor
const PORT = 3900;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
