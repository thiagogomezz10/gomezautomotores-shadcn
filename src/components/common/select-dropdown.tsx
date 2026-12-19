import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface SelectDropdownProps {
  options: SelectOption[]
  label: string
  filterKey: string
  placeholder: string
  value?: SelectOption["value"]
  disabled?: boolean
  onSelect: (key: string, value: SelectOption["value"]) => void
}

export interface SelectOption {
  label: string
  value: string | number | null
}

export const SelectDropdown = ({
  options,
  label,
  filterKey,
  placeholder,
  value,
  disabled,
  onSelect,
}: SelectDropdownProps) => {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <Select<SelectOption["value"]>
        items={options}
        value={value ?? null}
        disabled={disabled}
        onValueChange={(nuevoValor) => onSelect(filterKey, nuevoValor)}
      >
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  )
}
