import {
  SelectDropdown,
  type SelectOption,
} from "@/components/common/select-dropdown"
import { RangeSliderCard } from "@/components/common/range-slider-card"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { useOpcionesCatalogo } from "@/hooks/use-opciones-catalogo"
import type { FiltrosForm } from "@/features/clientes/upload"
import { useRango } from "@/features/clientes/hooks/useRango"
import { useToggleSwitch } from "@/features/clientes/hooks/useToggleSwitch"
import { ChevronDownIcon } from "lucide-react"
import { useFormContext } from "react-hook-form"
import { PRECIO, ANIO } from "@/config/filtros"
import { Switch } from "@/components/ui/switch"

interface AutoFiltersProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const formatoPrecio = (n: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n)

// Claves de filtro tipadas (no strings sueltos)
type VehiculoFilterKey =
  | "vehiculos.marca"
  | "vehiculos.modelo"
  | "vehiculos.combustible"
  | "vehiculos.caja"
  | "vehiculos.precioMin"
  | "vehiculos.precioMax"

export const AutoFilters = ({ open, onOpenChange }: AutoFiltersProps) => {
  const { setValue, watch } = useFormContext<FiltrosForm>()

  // Estado derivado: modelos según la marca elegida (sin useState)
  const marcaSeleccionada = watch("vehiculos.marca")

  const precio = useRango(
    "vehiculos.precioMin",
    "vehiculos.precioMax",
    PRECIO.min,
    PRECIO.max
  )
  const anio = useRango(
    "vehiculos.anioMin",
    "vehiculos.anioMax",
    ANIO.min,
    ANIO.max
  )
  const stockVirtual = useToggleSwitch("vehiculos.stockVirtual")

  const {
    opcionesMarca,
    opcionesModelo,
    opcionesCombustible,
    opcionesCaja,
  } = useOpcionesCatalogo(marcaSeleccionada)

  interface FiltroDef {
    label: string
    filterKey: VehiculoFilterKey
    options: SelectOption[]
    disabled?: boolean
  }

  const filtros: FiltroDef[] = [
    {
      label: "Marca",
      filterKey: "vehiculos.marca",
      options: opcionesMarca,
    },
    {
      label: "Modelo",
      filterKey: "vehiculos.modelo",
      options: opcionesModelo,
      disabled: marcaSeleccionada == null,
    },
    {
      label: "Combustible",
      filterKey: "vehiculos.combustible",
      options: opcionesCombustible,
    },
    {
      label: "Caja",
      filterKey: "vehiculos.caja",
      options: opcionesCaja,
    },
  ]

  const onSelect = (key: string, value: SelectOption["value"]) => {
    // Toggle: clickear la opción ya seleccionada la des-selecciona
    const campo = key as VehiculoFilterKey
    setValue(campo, watch(campo) === value ? null : (value as number))
  }

  return (
    <Field>
      <Collapsible open={open} onOpenChange={onOpenChange}>
        <CollapsibleTrigger
          render={
            <Button variant="ghost" className="w-full p-2 text-base">
              <span className="group-data-panel-open/button:font-bold">
                Autos
              </span>
              <ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
            </Button>
          }
        />
        <CollapsibleContent className="p-2">
          <FieldGroup>
            {filtros.map((f) => (
              <SelectDropdown
                key={f.filterKey}
                {...f}
                value={watch(f.filterKey)}
                placeholder={`Seleccionar ${f.label.toLowerCase()}`}
                onSelect={onSelect}
              />
            ))}
            <RangeSliderCard
              label="Precio"
              {...precio}
              {...PRECIO}
              formatValue={formatoPrecio}
            />
            <RangeSliderCard label="Año" {...anio} {...ANIO} />
            <Field orientation="horizontal">
              <Switch
                checked={stockVirtual.checked}
                onCheckedChange={stockVirtual.onCheckedChange}
              />
              <FieldLabel>Stock Virtual</FieldLabel>
            </Field>
          </FieldGroup>
        </CollapsibleContent>
      </Collapsible>
    </Field>
  )
}
