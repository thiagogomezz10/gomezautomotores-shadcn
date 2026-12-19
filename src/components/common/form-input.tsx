import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

// Tipo base para luego derivar según la prop 'type'
type BaseFormInputProps<T extends FieldValues> = {
  control: Control<T>
  name: FieldPath<T>
  label: string
  id: string
  placeholder?: string
  className?: string
}

type TextInputProps<T extends FieldValues> = BaseFormInputProps<T> & {
  type?: "text"
}

type NumberInputProps<T extends FieldValues> = BaseFormInputProps<T> & {
  type: "number"
}

type TextAreaProps<T extends FieldValues> = BaseFormInputProps<T> & {
  type: "text-area"
  rows?: number
}

type SwitchInputProps<T extends FieldValues> = BaseFormInputProps<T> & {
  type: "switch"
}

type FormInputProps<T extends FieldValues> =
  | TextInputProps<T>
  | NumberInputProps<T>
  | TextAreaProps<T>
  | SwitchInputProps<T>

export const FormInput = <T extends FieldValues>(props: FormInputProps<T>) => {
  const { control, name, label, id, placeholder, className } = props

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const ariaInvalid = fieldState.invalid

        if (props.type === "switch") {
          return (
            <FieldGroup className="col-span-1 w-full max-w-sm">
              <FieldLabel htmlFor={id}>
                <Field
                  orientation="horizontal"
                  data-invalid={fieldState.invalid}
                >
                  <FieldContent>
                    <FieldTitle>{label}</FieldTitle>
                  </FieldContent>
                  <Switch
                    id={id}
                    name={field.name}
                    ref={field.ref}
                    checked={!!field.value}
                    onCheckedChange={field.onChange}
                    onBlur={field.onBlur}
                    aria-invalid={ariaInvalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              </FieldLabel>
            </FieldGroup>
          )
        }

        return (
          <Field
            data-invalid={fieldState.invalid}
            className={cn("col-span-3 md:col-span-1", className)}
          >
            <FieldLabel htmlFor={id}>{label}</FieldLabel>

            {props.type === "text-area" ? (
              <Textarea
                id={id}
                name={field.name}
                ref={field.ref}
                rows={props.rows ?? 4}
                placeholder={placeholder}
                value={field.value ?? ""}
                onBlur={field.onBlur}
                onChange={(event) => field.onChange(event.target.value)}
                aria-invalid={ariaInvalid}
              />
            ) : (
              <Input
                id={id}
                type={props.type ?? "text"}
                name={field.name}
                ref={field.ref}
                placeholder={placeholder}
                value={field.value ?? ""}
                onBlur={field.onBlur}
                onChange={(event) => {
                  const value = event.target.value

                  field.onChange(
                    props.type === "number"
                      ? value === ""
                        ? null
                        : Number(value)
                      : value
                  )
                }}
                aria-invalid={ariaInvalid}
              />
            )}

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )
      }}
    />
  )
}
