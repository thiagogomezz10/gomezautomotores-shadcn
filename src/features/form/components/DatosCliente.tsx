import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Controller, useFormContext } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import type { CreateClienteSchemaType } from "../schemas/cliente"

export const DatosClienteForm = () => {
  const form = useFormContext<CreateClienteSchemaType>()
  return (
    <FieldSet>
      <FieldLegend>Datos del cliente</FieldLegend>
      <FieldDescription>Ingresá los datos del cliente.</FieldDescription>
      <FieldGroup className="grid grid-cols-12">
        <Controller
          name="nombre"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="col-span-12 md:col-span-4"
            >
              <FieldLabel htmlFor="form-rhf-nombre">Nombre</FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="apellido"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="col-span-12 md:col-span-4"
            >
              <FieldLabel htmlFor="form-rhf-apellido">Apellido</FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="domicilio"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="col-span-12 md:col-span-4"
            >
              <FieldLabel htmlFor="form-rhf-domicilio">Domicilio</FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="telefono_1"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="col-span-12 md:col-span-4"
            >
              <FieldLabel htmlFor="form-rhf-telefono-1">Teléfono 1</FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="telefono_2"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="col-span-12 md:col-span-4"
            >
              <FieldLabel htmlFor="form-rhf-telefono-2">Teléfono 2</FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="trabajo"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="col-span-12 md:col-span-4"
            >
              <FieldLabel htmlFor="form-rhf-trabajo">Trabajo</FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="col-span-12 md:col-span-8"
            >
              <FieldLabel htmlFor="form-rhf-email">Email</FieldLabel>
              <Input {...field} type="email" />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="recomendadoPor"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className="col-span-12 md:col-span-4"
            >
              <FieldLabel htmlFor="form-rhf-recomendado-por">
                Recomendado por
              </FieldLabel>
              <Input {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="stellantis"
          control={form.control}
          render={({ field }) => (
            <FieldGroup className="col-span-3 w-full max-w-sm">
              <FieldLabel htmlFor="stellantis">
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Stellantis</FieldTitle>
                  </FieldContent>
                  <Switch
                    id="form-rhf-stellantis"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                </Field>
              </FieldLabel>
            </FieldGroup>
          )}
        />
        <Controller
          name="revendedor"
          control={form.control}
          render={({ field }) => (
            <FieldGroup className="col-span-3 w-full max-w-sm">
              <FieldLabel htmlFor="revendedor">
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>Revendedor</FieldTitle>
                  </FieldContent>
                  <Switch
                    id="form-rhf-revendedor"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                </Field>
              </FieldLabel>
            </FieldGroup>
          )}
        />
        {/* TODO: Esto iría en AutoBusca
        <Controller
          name="observacionesBusqueda"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="col-span-12">
              <FieldLabel htmlFor="form-rhf-observaciones-busqueda">
                Observaciones de búsqueda
              </FieldLabel>
              <Textarea {...field} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />*/}
      </FieldGroup>
    </FieldSet>
  )
}
