export interface AutoCliente {
  id: number
  idCliente: number
  idModelo: number
  modelo: string
  idMarca: number
  marca: string
  idCombustible: number | null
  combustible: string | null
  idCaja: number | null
  caja: string | null
  anio: number | null
  version: string | null
  motor: string | null
  valorVenta: number | null
  valorInfoAuto: number | null
  valorMercadoLibre: number | null
  observaciones: string | null
  stockVirtual: boolean
  color: string | null
  kilometraje: number | null
}

export interface AutoBusqueda {
  id: number
  idCliente: number
  idModelo: number
  modelo: string
  idMarca: number
  marca: string
  idCombustible: number | null
  combustible: string | null
  idCaja: number | null
  caja: string | null
  anioMin: number | null
  anioMax: number | null
  version: string | null
  motor: string | null
  precioMin: number | null
  precioMax: number | null
}

export interface Cliente {
  id: number
  fechaAlta: string
  fechaModificacion: string
  nombre: string
  apellido: string
  telefono_1: string | null
  telefono_2: string | null
  email: string | null
  domicilio: string | null
  trabajo: string | null
  recomendadoPor: string | null
  stellantis: boolean
  revendedor: boolean
  observacionesBusqueda: string | null
  autos: AutoCliente[]
  busca: AutoBusqueda[]
}

export interface Marca {
  id: number
  nombre: string
}

export interface Modelo {
  id: number
  nombre: string
  idMarca: number
  marca?: string
}

export interface Combustible {
  id: number
  nombre: string
}

export interface Caja {
  id: number
  nombre: string
}

// Contrato estructural que satisfacen Marca, Modelo, Combustible y Caja
export interface CatalogItem {
  id: number
  nombre: string
}

export interface Pagination {
  count: number
  page: number
  limit: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export interface ApiResponse<T> {
  success: true
  data: T
  pagination?: Pagination
}
