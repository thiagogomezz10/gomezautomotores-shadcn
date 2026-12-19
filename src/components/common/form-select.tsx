import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import type { SelectOption } from "@/components/common/select-dropdown"

type FormSelectProps<T extends FieldValues> = {
  control: Control<T>
  name: FieldPath<T>
  label: string
  id: string
  placeholder: string
  options: SelectOption[]
  disabled?: boolean
  deselectOnReselect?: boolean
  emptyValue?: number | null
}

export const FormSelect = <T extends FieldValues>({
  control,
  name,
  label,
  id,
  placeholder,
  options,
  disabled = false,
  deselectOnReselect = false,
  emptyValue = null,
}: FormSelectProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const value = field.value === emptyValue ? null : field.value

        return (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>

            <Select<number>
              items={options}
              value={value}
              disabled={disabled}
              onValueChange={(newValue) => {
                field.onChange(
                  deselectOnReselect && newValue === value
                    ? emptyValue
                    : newValue
                )
              }}
            >
              <SelectTrigger id={id}>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>

              <SelectContent>
                <SelectGroup>
                  {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )
      }}
    />
  )
}
