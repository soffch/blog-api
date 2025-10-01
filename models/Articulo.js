const { Schema, model } = require("mongoose");

const ArticuloSchema = new Schema({
  titulo: { type: String, required: true },
  contenido: { type: String, required: true },
  fecha: { type: String, required: true },
  imagen: { type: String, default: "" }
});

module.exports = model("Articulo", ArticuloSchema);
