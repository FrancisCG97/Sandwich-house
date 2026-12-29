import type { Request, Response } from "express";
import { categoriasService } from "../services/categoria.service.js";
import {
    crearCategoriaSchema,
    actualizarCategoriaSchema,
} from "../schemas/categoria.schema.js";

function leerId(req: Request): number | null {
    const id = Number(req.params.id);

    return Number.isInteger(id) && id > 0 ? id : null;
}

export async function listarCategorias(_req: Request, res: Response) {
    const categorias = await categoriasService.listar();
    res.json(categorias);
}

export async function obtenerCategoria(req: Request, res: Response) {
    const id = leerId(req);

    if (id === null) {
        res.status(400).json({ mensaje: "ID inválido" });
        return;
    }

    const categoria = await categoriasService.obtenerPorId(id);

    if (!categoria) {
        res.status(404).json({ mensaje: "Categoría no encontrada" });
        return;
    }

    res.json(categoria);
}

export async function crearCategoria(req: Request, res: Response) {
    const resultado = crearCategoriaSchema.safeParse(req.body);

    if (!resultado.success) {
        res.status(400).json({
            mensaje: "Datos inválidos",
            errores: resultado.error.issues,
        });
        return;
    }

    const categoria = await categoriasService.crear(resultado.data);

    res.status(201).json(categoria);
}

export async function actualizarCategoria(req: Request, res: Response) {
    const id = leerId(req);

    if (id === null) {
        res.status(400).json({ mensaje: "ID inválido" });
        return;
    }

    const resultado = actualizarCategoriaSchema.safeParse(req.body);

    if (!resultado.success) {
        res.status(400).json({
            mensaje: "Datos inválidos",
            errores: resultado.error.issues,
        });
        return;
    }

    const existe = await categoriasService.obtenerPorId(id);

    if (!existe) {
        res.status(404).json({ mensaje: "Categoría no encontrada" });
        return;
    }

    const categoria = await categoriasService.actualizar( id, resultado.data );
    res.json(categoria);
}

export async function eliminarCategoria(req: Request, res: Response) {
    const id = leerId(req);

    if (id === null) {
        res.status(400).json({ mensaje: "ID inválido" });
        return;
    }

    const existe = await categoriasService.obtenerPorId(id);

    if (!existe) {
        res.status(404).json({ mensaje: "Categoría no encontrada" });
        return;
    }

    await categoriasService.eliminar(id);
    res.status(204).send();
}