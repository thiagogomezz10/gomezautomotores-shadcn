import type { Cliente } from "@/types"
import { buscarClientes, type FiltrosForm } from "@/features/clientes/upload"
import { useCallback, useRef, useState } from "react"

type Pagination = Awaited<ReturnType<typeof buscarClientes>>["pagination"]

export const useBuscarClientes = () => {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const controllerRef = useRef<AbortController | null>(null)

  const buscar = useCallback(async (filtros: FiltrosForm) => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    try {
      setLoading(true)
      setError(null)
      const res = await buscarClientes(filtros)
      if (controller.signal.aborted) return
      setClientes(res.clientes)
      setPagination(res.pagination)
    } catch {
      if (!controller.signal.aborted) {
        setError("No se pudo realizar la búsqueda.")
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, [])

  return { clientes, pagination, loading, error, buscar }
}
