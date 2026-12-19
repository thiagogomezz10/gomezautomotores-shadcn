import type { AutoBuscaSchema } from "./schemas/autoBusca"
import type { AutoClienteSchema } from "./schemas/autoCliente"
import type { ClienteSchema, CreateClienteSchemaType } from "./schemas/cliente"

export const ClienteFormDefaults: ClienteSchema = {
  nombre: "",
  apellido: "",
  telefono_1: "",
  telefono_2: "",
  email: "",
  domicilio: "",
  trabajo: "",
  recomendadoPor: "",
  stellantis: false,
  revendedor: false,
  observacionesBusqueda: "",
}

// idModelo en 0 = sin selección: la validación (entero positivo) lo rechaza
// con "El modelo es obligatorio." hasta que se elija un modelo.
export const AutoClienteFormDefaults: AutoClienteSchema = {
  idModelo: 0,
  idCombustible: null,
  idCaja: null,
  anio: null,
  version: "",
  motor: "",
  valorVenta: null,
  valorInfoAuto: null,
  valorMercadoLibre: null,
  observaciones: null,
  stockVirtual: false,
  color: "",
  kilometraje: null,
}

// idModelo en 0 = sin selección: la validación (entero positivo) lo rechaza
// con "El modelo es obligatorio." hasta que se elija un modelo.
export const AutoBuscaFormDefaults: AutoBuscaSchema = {
  idModelo: 0,
  idCombustible: null,
  idCaja: null,
  anioMin: null,
  anioMax: null,
  version: "",
  motor: "",
  precioMin: null,
  precioMax: null,
}

export const CreateClienteFormDefaults: CreateClienteSchemaType = {
  ...ClienteFormDefaults,
  autos: [],
  busca: [],
}
