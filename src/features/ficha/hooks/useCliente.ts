import axios from "axios"
import api from "@/lib/api"
import type { ApiResponse, Cliente } from "@/types"
import { useCallback, useEffect, useRef, useState } from "react"

export const useCliente = (id?: string) => {
  const [cliente, setCliente] = useState<Cliente>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const controllerRef = useRef<AbortController | null>(null)

  const buscar = useCallback(async () => {
    controllerRef.current?.abort()

    if (!id) {
      // TODO: alta de cliente (aún no hay flujo de creación)
      controllerRef.current = null
      setLoading(false)
      return
    }

    const controller = new AbortController()
    controllerRef.current = controller

    try {
      setLoading(true)
      setError(null)
      const res = await api.get<ApiResponse<Cliente>, ApiResponse<Cliente>>(
        `clientes/${id}`,
        { signal: controller.signal }
      )
      if (controller.signal.aborted) return
      setCliente(res.data)
    } catch (err) {
      if (controller.signal.aborted) return
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        setError("Cliente no encontrado.")
      } else {
        setError("No se pudo realizar la búsqueda.")
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, [id])

  // Al desmontar, se aborta la petición en curso
  useEffect(() => () => controllerRef.current?.abort(), [])

  return { cliente, loading, error, buscar }
}
