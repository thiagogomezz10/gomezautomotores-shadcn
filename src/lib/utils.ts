export { cn } from "cn"

export const normalizarTexto = (text: string) => {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

export const formatearFecha = (fechaStr: string) => {
  if (!fechaStr) return null
  const fecha = new Date(fechaStr)
  if (Number.isNaN(fecha.getTime())) return String(fechaStr)
  return fecha.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

export const formatearMoneda = (precio: number | null) => {
  if (!precio) return null
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(precio)
}
