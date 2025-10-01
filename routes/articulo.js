const express = require("express");
const multer = require("multer");
const moment = require("moment");
const Articulo = require("../models/Articulo");

const router = express.Router();

// Multer 
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "./uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });


router.post("/", upload.single("imagen"), async (req, res) => {
  try {
    const { titulo, contenido } = req.body;

 
    if (!titulo || !contenido) {
      return res.status(400).json({ message: "Título y contenido son obligatorios" });
    }

    const nuevoArticulo = new Articulo({
      titulo,
      contenido,
      fecha: moment().format("YYYY-MM-DD HH:mm:ss"),
      imagen: req.file ? req.file.filename : ""
    });

    await nuevoArticulo.save();
    res.status(201).json({ message: "Artículo creado con éxito", articulo: nuevoArticulo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear artículo" });
  }
});

// GET Lista todos los articulos
router.get("/", async (req, res) => {
  try {
    const articulos = await Articulo.find().sort({ fecha: -1 }); 
    res.status(200).json(articulos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener artículos" });
  }
});

// PUT 
router.put("/:id", async (req, res) => {
  try {
    const { titulo, contenido } = req.body;

    
    if (!titulo || !contenido) {
      return res.status(400).json({ message: "Título y contenido son obligatorios" });
    }

    const articuloActualizado = await Articulo.findByIdAndUpdate(
      req.params.id,
      { titulo, contenido },
      { new: true } 
    );

    if (!articuloActualizado) {
      return res.status(404).json({ message: "Artículo no encontrado" });
    }

    res.status(200).json({
      message: "Artículo actualizado con éxito",
      articulo: articuloActualizado
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al actualizar artículo" });
  }
});



module.exports = router;
