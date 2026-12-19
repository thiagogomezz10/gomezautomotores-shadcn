import type { Rango } from "@/components/common/range-slider-card"
import type { FiltrosForm } from "@/features/clientes/upload"
import { useFormContext } from "react-hook-form"

type RangoKey =
  | "vehiculos.precioMin"
  | "vehiculos.precioMax"
  | "vehiculos.anioMin"
  | "vehiculos.anioMax"

export const useRango = (
  minKey: RangoKey,
  maxKey: RangoKey,
  min: number,
  max: number
) => {
  const { setValue, watch } = useFormContext<FiltrosForm>()

  const value: Rango = [watch(minKey) ?? min, watch(maxKey) ?? max]

  const onRangeChange = ([desde, hasta]: Rango) => {
    setValue(minKey, desde)
    setValue(maxKey, hasta)
  }

  return { value, onRangeChange }
}
