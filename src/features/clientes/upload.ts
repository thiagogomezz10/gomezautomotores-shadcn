import { ANIO, PRECIO } from "@/config/filtros"
import api from "@/lib/api"
import type { ApiResponse, Cliente } from "@/types"
import { z } from "zod"

export const BOTONES_CLIENTE = [
  { key: "nombre", label: "Nombre" },
  { key: "apellido", label: "Apellido" },
  { key: "telefono", label: "Teléfono" },
  { key: "trabajo", label: "Trabajo" },
  { key: "recomendadoPor", label: "Recomendado por" },
] as const

const CAMPOS_CLIENTE = BOTONES_CLIENTE.map(({ key }) => key)

const quitarNulos = <T extends object>(obj: T): T =>
  Object.fromEntries(
    Object.entries(obj)
      .filter(([, valor]) => valor !== null)
      .map(([clave, valor]) => [
        clave,
        typeof valor === "object" ? quitarNulos(valor) : valor,
      ])
  ) as T

const filtrosSchema = z
  .object({
    query: z.object({
      texto: z
        .string()
        .trim()
        .nullable()
        .transform((texto) => (texto === "" ? null : texto)),
    }),
    cliente: z.object({
      campo: z.enum(CAMPOS_CLIENTE).nullable(),
      stellantis: z.boolean().nullable(),
      revendedor: z.boolean().nullable(),
    }),
    vehiculos: z.object({
      marca: z.number().int().min(0).nullable(),
      modelo: z.number().int().min(0).nullable(),
      combustible: z.number().int().min(0).nullable(),
      caja: z.number().int().min(0).nullable(),
      anioMin: z
        .number()
        .int()
        .min(ANIO.min)
        .max(ANIO.max)
        .nullable()
        .transform((anio) => (anio === ANIO.min ? null : anio)),
      anioMax: z
        .number()
        .int()
        .min(ANIO.min)
        .max(ANIO.max)
        .nullable()
        .transform((anio) => (anio === ANIO.max ? null : anio)),
      precioMin: z
        .number()
        .int()
        .min(PRECIO.min)
        .max(PRECIO.max)
        .nullable()
        .transform((precio) => (precio === PRECIO.max ? null : precio)),
      precioMax: z
        .number()
        .int()
        .min(PRECIO.min)
        .max(PRECIO.max)
        .nullable()
        .transform((precio) => (precio === PRECIO.max ? null : precio)),
      stockVirtual: z.boolean().nullable(),
    }),
    pagination: z.object({
      limit: z.number().int().min(1).max(100).nullable(),
      page: z.number().int().min(1).nullable(),
    }),
  })
  .transform((filtros) => quitarNulos(filtros))

export type FiltrosForm = z.input<typeof filtrosSchema>

export const filtrosIniciales: FiltrosForm = {
  query: {
    texto: null,
  },
  cliente: {
    campo: null,
    stellantis: null,
    revendedor: null,
  },
  vehiculos: {
    marca: null,
    modelo: null,
    combustible: null,
    caja: null,
    anioMin: null,
    anioMax: null,
    precioMin: null,
    precioMax: null,
    stockVirtual: null,
  },
  pagination: {
    limit: null,
    page: null,
  },
}

export const buscarClientes = async (filtros: FiltrosForm) => {
  const payload = filtrosSchema.parse(filtros)
  const res = await api.post<ApiResponse<Cliente[]>, ApiResponse<Cliente[]>>(
    "/clientes/buscar",
    payload
  )
  return { clientes: res.data, pagination: res.pagination }
}
