import { Field, FieldLabel } from "@/components/ui/field"
import { Slider } from "@/components/ui/slider"

export type Rango = [number, number]

interface RangeSliderCardProps {
  label: string
  value: Rango
  min: number
  max: number
  step: number
  onRangeChange: (value: Rango) => void
  formatValue?: (n: number) => string
}

export const RangeSliderCard = ({
  label,
  value,
  min,
  max,
  step,
  onRangeChange,
  formatValue = String,
}: RangeSliderCardProps) => {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <Slider
        value={value}
        onValueChange={(nuevoValor) => {
          const [desde, hasta] = Array.isArray(nuevoValor)
            ? nuevoValor
            : [nuevoValor, nuevoValor]
          onRangeChange([desde, hasta])
        }}
        min={min}
        max={max}
        step={step}
        className="w-full"
      />
      <p className="text-sm text-muted-foreground">
        {formatValue(value[0])} — {formatValue(value[1])}
      </p>
    </Field>
  )
}
