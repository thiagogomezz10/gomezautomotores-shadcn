import { z } from "zod"
import { ANIO } from "@/config/filtros"

export const autoClienteSchema = z.object({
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
  anio: z
    .number("El año debe ser un número.")
    .int("El año debe ser un número entero.")
    .min(ANIO.min, `El año no puede ser menor a ${ANIO.min}.`)
    .max(ANIO.max, `El año no puede ser mayor a ${ANIO.max}.`)
    .nullable(),
  version: z.string().max(100, "El máximo de caracteres es 100").optional(),
  motor: z.string().max(100, "El máximo de caracteres es 100").optional(),
  valorVenta: z
    .number("El valor de venta debe ser un número.")
    .int("El valor de venta debe ser un número entero.")
    .positive("El valor de venta debe ser mayor a 0.")
    .nullable(),
  valorInfoAuto: z
    .number("El valor de InfoAuto debe ser un número.")
    .int("El valor de InfoAuto debe ser un número entero.")
    .positive("El valor de InfoAuto debe ser mayor a 0.")
    .nullable(),
  valorMercadoLibre: z
    .number("El valor de MercadoLibre debe ser un número.")
    .int("El valor de MercadoLibre debe ser un número entero.")
    .positive("El valor de MercadoLibre debe ser mayor a 0.")
    .nullable(),
  observaciones: z
    .string()
    .max(255, "El máximo de caracteres es 255")
    .nullable(),
  stockVirtual: z.boolean(),
  color: z.string().max(100, "El máximo de caracteres es 100").optional(),
  kilometraje: z
    .number("El kilometraje debe ser un número.")
    .int("El kilometraje debe ser un número entero.")
    .min(0, "El kilometraje no puede ser negativo.")
    .nullable(),
})

export type AutoClienteSchema = z.infer<typeof autoClienteSchema>

export type AutoClienteFormValues = AutoClienteSchema
