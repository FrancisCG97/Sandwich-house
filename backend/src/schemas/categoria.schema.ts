import { z } from 'zod';

export const crearCategoriaSchema = z.object({
    nombre: z
        .string()
        .trim()
        .min(2, "El nombre de la categoría debe tener al menos 2 caractertes")
        .max(50, "El nombre de la categoría no puede superar los 50 caracteres"),
    descripcion: z.string().trim().max(200).optional(),
});

export const actualizarCategoriaSchema = crearCategoriaSchema.partial();

export type CrearCategoriaInput = z.infer<typeof crearCategoriaSchema>;
export type ActualizarCategoriaInput = z.infer<typeof actualizarCategoriaSchema>;