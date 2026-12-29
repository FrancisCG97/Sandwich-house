import { prisma } from "../config/prisma.js";
import type {
    CrearCategoriaInput,
    ActualizarCategoriaInput,
} from "../schemas/categoria.schema.js";

export const categoriasService = {
    listar() {
        return prisma.categoria.findMany({ orderBy: { nombre: "asc" } });
    },

    obtenerPorId(id: number) {
        return prisma.categoria.findUnique({ where: { id } });
    },

    crear(data: CrearCategoriaInput) {
        return prisma.categoria.create({ data });
    },

    actualizar(id: number, data: ActualizarCategoriaInput) {
        return prisma.categoria.update({ where: { id }, data });
    },

    eliminar(id: number) {
        return prisma.categoria.delete({ where: { id } });
    },
};