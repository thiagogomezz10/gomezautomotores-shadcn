import {
  useFieldArray,
  useFormContext,
  useWatch,
  type Control,
} from "react-hook-form"
import type { CreateClienteSchemaType } from "../schemas/cliente"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useOpcionesCatalogo } from "@/hooks/use-opciones-catalogo"
import { AutoClienteFormDefaults } from "../defaults"
import { CirclePlus } from "lucide-react"
import { useState } from "react"
import type { AutoClienteFormValues } from "../schemas/autoCliente"
import type { SelectOption } from "@/components/common/select-dropdown"
import { FormSelect } from "@/components/common/form-select"
import { FormInput } from "@/components/common/form-input"
import { AutoCollapsibleCard } from "@/components/common/auto-collapsible-card"

export const AutosClienteForm = () => {
  const { control } = useFormContext<CreateClienteSchemaType>()
  const { fields, append, remove } = useFieldArray({
    name: "autos",
    control,
  })

  return (
    <FieldSet>
      <div className="flex items-center gap-4">
        <div>
          <FieldLegend>Autos del cliente</FieldLegend>
          <FieldDescription>
            Ingresá los datos de los autos del cliente.
          </FieldDescription>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => append(AutoClienteFormDefaults)}
        >
          <CirclePlus />
        </Button>
      </div>
      {fields.map((field, index) => (
        <DatosAutoCliente
          key={field.id}
          control={control}
          index={index}
          remove={remove}
          // La card recién agregada arranca desplegada para completar;
          // las ya existentes se muestran colapsadas. defaultOpen solo
          // aplica al montar, así que no reabre cards previas.
          defaultOpen={index === fields.length - 1}
        />
      ))}
    </FieldSet>
  )
}

interface DatosAutoClienteProps {
  control: Control<CreateClienteSchemaType>
  index: number
  remove: (index?: number) => void
  defaultOpen: boolean
}

type CampoInput = {
  name: Extract<
    keyof AutoClienteFormValues,
    | "anio"
    | "version"
    | "motor"
    | "color"
    | "kilometraje"
    | "valorVenta"
    | "valorInfoAuto"
    | "valorMercadoLibre"
  >
  label: string
  idSufijo: string
  numerico?: boolean
}

const CAMPOS_INPUT: CampoInput[] = [
  { name: "anio", label: "Año", idSufijo: "anio", numerico: true },
  { name: "version", label: "Versión", idSufijo: "version" },
  { name: "motor", label: "Motor", idSufijo: "motor" },
  { name: "color", label: "Color", idSufijo: "color" },
  {
    name: "kilometraje",
    label: "Kilometraje",
    idSufijo: "kilometraje",
    numerico: true,
  },
  {
    name: "valorVenta",
    label: "Valor de venta",
    idSufijo: "valor-venta",
    numerico: true,
  },
  {
    name: "valorInfoAuto",
    label: "Valor de InfoAuto",
    idSufijo: "valor-infoauto",
    numerico: true,
  },
  {
    name: "valorMercadoLibre",
    label: "Valor de MercadoLibre",
    idSufijo: "valor-mercadolibre",
    numerico: true,
  },
]

type CampoSelectToggle = {
  name: Extract<keyof AutoClienteFormValues, "idCombustible" | "idCaja">
  label: string
  idSufijo: string
  placeholder: string
  opciones: SelectOption[]
}

const DatosAutoCliente = ({
  control,
  index,
  remove,
  defaultOpen,
}: DatosAutoClienteProps) => {
  const { setValue } = useFormContext<CreateClienteSchemaType>()

  // La marca es solo ayuda de UI para filtrar modelos: no va al schema.
  const [idMarca, setIdMarca] = useState<number | null>(null)

  // Valores en tiempo real para el resumen del header
  const idModelo = useWatch({ control, name: `autos.${index}.idModelo` })
  const version = useWatch({ control, name: `autos.${index}.version` })

  const {
    opcionesMarca,
    opcionesModelo,
    opcionesCombustible,
    opcionesCaja,
    marcaNombre,
    modeloNombre,
  } = useOpcionesCatalogo(idMarca, idModelo)

  // Va dentro del componente porque las opciones vienen del catálogo.
  const camposSelectToggle: CampoSelectToggle[] = [
    {
      name: "idCombustible",
      label: "Combustible",
      idSufijo: "combustible",
      placeholder: "Seleccionar combustible",
      opciones: opcionesCombustible,
    },
    {
      name: "idCaja",
      label: "Caja",
      idSufijo: "caja",
      placeholder: "Seleccionar caja",
      opciones: opcionesCaja,
    },
  ]

  return (
    <AutoCollapsibleCard
      defaultOpen={defaultOpen}
      marcaNombre={marcaNombre}
      modeloNombre={modeloNombre}
      version={version}
      onRemove={() => remove(index)}
    >
      <FieldGroup className="grid gap-4 sm:grid-cols-3">
        {/* Marca: estado local, no va al schema */}
        <Field>
          <FieldLabel htmlFor={`form-rhf-autos-${index}-marca`}>
            Marca
          </FieldLabel>
          <Select<number | null>
            items={opcionesMarca}
            value={idMarca}
            onValueChange={(nuevaMarca) => {
              if (nuevaMarca === idMarca) setIdMarca(null)
              else setIdMarca(nuevaMarca)
              // Cambiar la marca invalida el modelo elegido: se vuelve a pedir.
              setValue(`autos.${index}.idModelo`, 0)
            }}
          >
            <SelectTrigger id={`form-rhf-autos-${index}-marca`}>
              <SelectValue placeholder="Seleccionar marca" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {opcionesMarca.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        {/* Modelo: depende de la marca elegida */}
        <FormSelect
          control={control}
          name={`autos.${index}.idModelo`}
          label="Modelo"
          id={`form-rhf-autos-${index}-modelo`}
          placeholder="Seleccionar modelo"
          options={opcionesModelo}
          disabled={idMarca == null}
          emptyValue={0}
          deselectOnReselect
        />

        {camposSelectToggle.map(
          ({ name, label, idSufijo, placeholder, opciones }) => (
            <FormSelect
              key={name}
              control={control}
              name={`autos.${index}.${name}`}
              label={label}
              id={`form-rhf-autos-${index}-${idSufijo}`}
              placeholder={placeholder}
              options={opciones}
              deselectOnReselect
            />
          )
        )}

        {CAMPOS_INPUT.map(({ name, label, idSufijo, numerico }) => (
          <FormInput
            key={name}
            control={control}
            name={`autos.${index}.${name}`}
            label={label}
            id={`form-rhf-autos-${index}-${idSufijo}`}
            type={numerico ? "number" : "text"}
          />
        ))}

        <FormInput
          key={`autos.${index}.stockVirtual`}
          control={control}
          name={`autos.${index}.stockVirtual`}
          label="Stock Virtual"
          id={`form-rhf-autos-${index}-stock-virtual`}
          type="switch"
        />

        <FormInput
          key={`autos.${index}.observaciones`}
          className="md:col-span-3"
          name={`autos.${index}.observaciones`}
          label="Observaciones"
          control={control}
          id={`form-rhf-autos-${index}-observaciones`}
          placeholder="Escriba aquí..."
          type="text-area"
          rows={3}
        />
      </FieldGroup>
    </AutoCollapsibleCard>
  )
}
