import api from "@/lib/api"
import type { ApiResponse, Caja, Combustible, Marca, Modelo } from "@/types"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

interface CatalogoContextValue {
  marcas: Marca[]
  modelos: Modelo[]
  combustibles: Combustible[]
  cajas: Caja[]
  loading: boolean
  error: string | null
  refresh: () => void
  modelosPorMarca: (idMarca: number) => Modelo[]
}

const CatalogoContext = createContext<CatalogoContextValue | null>(null)

export const CatalogoProvider = ({ children }: { children: ReactNode }) => {
  const [marcas, setMarcas] = useState<Marca[]>([])
  const [modelos, setModelos] = useState<Modelo[]>([])
  const [combustibles, setCombustibles] = useState<Combustible[]>([])
  const [cajas, setCajas] = useState<Caja[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshTick, setRefreshTick] = useState(0)

  const refresh = useCallback(() => setRefreshTick((t) => t + 1), [])

  useEffect(() => {
    const controller = new AbortController()

    const fetchCatalogos = async () => {
      setLoading(true)
      setError(null)

      const results = await Promise.allSettled([
        api.get<ApiResponse<Marca[]>, ApiResponse<Marca[]>>("/marcas", { signal: controller.signal }),
        api.get<ApiResponse<Modelo[]>, ApiResponse<Modelo[]>>("/modelos", { signal: controller.signal }),
        api.get<ApiResponse<Combustible[]>, ApiResponse<Combustible[]>>("/combustibles", { signal: controller.signal }),
        api.get<ApiResponse<Caja[]>, ApiResponse<Caja[]>>("/cajas", { signal: controller.signal }),
      ])

      if (controller.signal.aborted) return

      const [rMarcas, rModelos, rCombustibles, rCajas] = results
      if (rMarcas.status === "fulfilled") setMarcas(rMarcas.value.data)
      if (rModelos.status === "fulfilled") setModelos(rModelos.value.data)
      if (rCombustibles.status === "fulfilled") setCombustibles(rCombustibles.value.data)
      if (rCajas.status === "fulfilled") setCajas(rCajas.value.data)

      const failed = results.filter((r) => r.status === "rejected")
      setError(failed.length > 0 ? "No se pudieron cargar los catálogos." : null)

      setLoading(false)
    }

    fetchCatalogos()

    return () => controller.abort()
  }, [refreshTick])

  const modelosPorMarca = useCallback(
    (idMarca: number) => modelos.filter((m) => m.idMarca === idMarca),
    [modelos]
  )

  const value = useMemo(
    () => ({
      marcas,
      modelos,
      combustibles,
      cajas,
      loading,
      error,
      refresh,
      modelosPorMarca,
    }),
    [marcas, modelos, combustibles, cajas, loading, error, refresh, modelosPorMarca]
  )

  return (
    <CatalogoContext.Provider value={value}>{children}</CatalogoContext.Provider>
  )
}

export const useCatalogo = () => {
  const ctx = useContext(CatalogoContext)
  if (!ctx) {
    throw new Error("useCatalogo debe usarse dentro de un CatalogoProvider")
  }
  return ctx
}
