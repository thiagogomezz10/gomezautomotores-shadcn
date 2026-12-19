import { z } from "zod"
import { autoClienteSchema } from "./autoCliente"
import { autoBuscaSchema } from "./autoBusca"

export const clienteSchema = z.object({
  nombre: z
    .string()
    .min(1, "El nombre es obligatorio")
    .max(100, "El máximo de caracteres es 100"),
  apellido: z
    .string()
    .min(1, "El apellido es obligatorio.")
    .max(100, "El máximo de caracteres es 100"),
  telefono_1: z
    .string()
    .regex(/^\d*$/, "El teléfono es inválido.")
    .max(100, "El máximo de caracteres es 100")
    .optional(),
  telefono_2: z
    .string()
    .regex(/^\d*$/, "El teléfono es inválido.")
    .max(100, "El máximo de caracteres es 100")
    .optional(),
  email: z.string().max(255, "El máximo de caracteres es 255").optional(),
  domicilio: z.string().max(100, "El máximo de caracteres es 100").optional(),
  trabajo: z.string().max(100, "El máximo de caracteres es 100").optional(),
  recomendadoPor: z
    .string()
    .max(100, "El máximo de caracteres es 100")
    .optional(),
  stellantis: z.boolean(),
  revendedor: z.boolean(),
  observacionesBusqueda: z
    .string()
    .max(255, "El máximo de caracteres es 255")
    .optional(),
})

export type ClienteSchema = z.infer<typeof clienteSchema>

export const CreateClienteSchema = clienteSchema.extend({
  autos: z.array(autoClienteSchema).default([]),
  busca: z.array(autoBuscaSchema).default([]),
})

export type CreateClienteSchemaType = z.input<typeof CreateClienteSchema>
