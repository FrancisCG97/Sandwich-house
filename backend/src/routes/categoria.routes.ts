import { Router } from "express";
import {
    listarCategorias,
    obtenerCategoria,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria,
} from "../controllers/categoria.controller.js";

const router = Router();

router.get("/", listarCategorias);
router.get("/:id", obtenerCategoria);
router.post("/", crearCategoria);
router.patch("/:id", actualizarCategoria);
router.delete("/:id", eliminarCategoria);

export default router;