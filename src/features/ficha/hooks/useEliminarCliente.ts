import api from "@/lib/api"
import { useState } from "react"

export const useEliminarCliente = () => {
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminacion, setErrorEliminacion] = useState<string | null>(null)

  const eliminar = async (id: number) => {
    try {
      setEliminando(true)
      setErrorEliminacion(null)
      await api.delete(`clientes/${id}`)
      return true
    } catch {
      setErrorEliminacion("No se pudo eliminar el cliente.")
      return false
    } finally {
      setEliminando(false)
    }
  }

  return { eliminando, errorEliminacion, eliminar }
}
