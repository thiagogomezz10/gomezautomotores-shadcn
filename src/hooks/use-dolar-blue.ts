import * as React from "react"

export type DolarBlue = {
  compra: string | null
  venta: string | null
  fechaActualizacion: string | null
}

// TODO: definir el endpoint de la cotización del dólar blue.
const DOLAR_BLUE_API_URL = ""

// Valores estáticos mientras no hay endpoint disponible.
const DOLAR_BLUE_ESTATICO: DolarBlue = {
  compra: "1230",
  venta: "1270",
  fechaActualizacion: "12:00",
}

export function useDolarBlue() {
  const [dolar] = React.useState<DolarBlue>(DOLAR_BLUE_ESTATICO)
  const [loading] = React.useState(false)
  const [error] = React.useState<string | null>(null)

  const refetch = React.useCallback(() => {
    // TODO: reemplazar los valores estáticos por el fetch a DOLAR_BLUE_API_URL.
    if (!DOLAR_BLUE_API_URL) return
  }, [])

  return { dolar, loading, error, refetch }
}
