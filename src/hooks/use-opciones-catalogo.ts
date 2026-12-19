import { useCatalogo } from "@/context/catalogo-provider"
import type { SelectOption } from "@/components/common/select-dropdown"
import type { CatalogItem } from "@/types"
import { useMemo } from "react"

/**
 * Normaliza una entidad de catálogo de la API ({ id, nombre })
 * al view model que consumen los selects ({ value, label }).
 */
export const toSelectOptions = (items: CatalogItem[]): SelectOption[] =>
  items.map(({ id, nombre }) => ({ value: id, label: nombre }))

export const useOpcionesCatalogo = (
  idMarca?: number | null,
  idModelo?: number | null
) => {
  const { marcas, modelos, combustibles, cajas, modelosPorMarca } =
    useCatalogo()

  const opcionesMarca = useMemo(() => toSelectOptions(marcas), [marcas])
  const opcionesModelo = useMemo(
    () => toSelectOptions(idMarca != null ? modelosPorMarca(idMarca) : []),
    [idMarca, modelosPorMarca]
  )
  const opcionesCombustible = useMemo(
    () => toSelectOptions(combustibles),
    [combustibles]
  )
  const opcionesCaja = useMemo(() => toSelectOptions(cajas), [cajas])

  const marcaNombre = useMemo(
    () =>
      idMarca != null
        ? (marcas.find((m) => m.id === idMarca)?.nombre ?? null)
        : null,
    [marcas, idMarca]
  )
  const modeloNombre = useMemo(
    () =>
      idModelo != null
        ? (modelos.find((m) => m.id === idModelo)?.nombre ?? null)
        : null,
    [modelos, idModelo]
  )

  return {
    opcionesMarca,
    opcionesModelo,
    opcionesCombustible,
    opcionesCaja,
    marcaNombre,
    modeloNombre,
  }
}
