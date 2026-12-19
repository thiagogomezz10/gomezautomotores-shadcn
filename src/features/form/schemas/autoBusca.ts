import { z } from "zod"
import { ANIO } from "@/config/filtros"

export const autoBuscaSchema = z.object({
  idModelo: z
    .number("El modelo es obligatorio.")
    .int("El modelo es obligatorio.")
    .positive("El modelo es obligatorio."),
  idCombustible: z
    .number("El combustible no es válido.")
    .int("El combustible no es válido.")
    .positive("El combustible no es válido.")
    .nullable(),
  idCaja: z
    .number("La caja no es válida.")
    .int("La caja no es válida.")
    .positive("La caja no es válida.")
    .nullable(),
  anioMin: z
    .number("El año debe ser un número.")
    .int("El año debe ser un número entero.")
    .min(ANIO.min, `El año no puede ser menor a ${ANIO.min}.`)
    .max(ANIO.max, `El año no puede ser mayor a ${ANIO.max}.`)
    .nullable(),
  anioMax: z
    .number("El año debe ser un número.")
    .int("El año debe ser un número entero.")
    .min(ANIO.min, `El año no puede ser menor a ${ANIO.min}.`)
    .max(ANIO.max, `El año no puede ser mayor a ${ANIO.max}.`)
    .nullable(),
  version: z.string().max(100, "El máximo de caracteres es 100").optional(),
  motor: z.string().max(100, "El máximo de caracteres es 100").optional(),
  precioMin: z
    .number("El precio debe ser un número.")
    .int("El precio debe ser un número entero.")
    .min(0, "El precio no puede ser negativo.")
    .nullable(),
  precioMax: z
    .number("El precio debe ser un número.")
    .int("El precio debe ser un número entero.")
    .min(0, "El precio no puede ser negativo.")
    .nullable(),
})

export type AutoBuscaSchema = z.infer<typeof autoBuscaSchema>

export type AutoBuscaFormValues = AutoBuscaSchema
