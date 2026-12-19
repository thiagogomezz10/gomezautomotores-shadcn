import type { FiltrosForm } from "@/features/clientes/upload"
import { useFormContext, useWatch } from "react-hook-form"

type SwitchKey =
  "cliente.stellantis" | "cliente.revendedor" | "vehiculos.stockVirtual"

export const useToggleSwitch = (key: SwitchKey) => {
  const { setValue } = useFormContext<FiltrosForm>()
  const valor = useWatch<FiltrosForm>({ name: key })

  const onCheckedChange = () => setValue(key, valor === true ? null : true)

  return { checked: valor === true, onCheckedChange }
}
