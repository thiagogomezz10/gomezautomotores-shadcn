import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import { useToggleSwitch } from "@/features/clientes/hooks/useToggleSwitch"
import { BOTONES_CLIENTE, type FiltrosForm } from "@/features/clientes/upload"
import { ChevronDownIcon } from "lucide-react"
import { useFormContext, useWatch } from "react-hook-form"

interface ClienteFiltersProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const ClienteFilters = ({ open, onOpenChange }: ClienteFiltersProps) => {
  const { setValue } = useFormContext<FiltrosForm>()
  const campo = useWatch<FiltrosForm>({ name: "cliente.campo" })
  const stellantis = useToggleSwitch("cliente.stellantis")
  const revendedor = useToggleSwitch("cliente.revendedor")
  const toggleCampo = (key: (typeof BOTONES_CLIENTE)[number]["key"]) => {
    setValue("cliente.campo", campo === key ? null : key)
  }
  return (
    <Field>
      <Collapsible open={open} onOpenChange={onOpenChange}>
        <CollapsibleTrigger
          render={
            <Button variant="ghost" className="w-full p-2 text-base">
              <span className="group-data-panel-open/button:font-bold">
                Clientes
              </span>
              <ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
            </Button>
          }
        />
        <CollapsibleContent className="flex flex-wrap items-center gap-2 p-2">
          <FieldGroup>
            <Field orientation="horizontal" className="flex-wrap">
              {BOTONES_CLIENTE.map(({ key, label }) => {
                const active = campo === key
                return (
                  <Button
                    key={key}
                    type="button"
                    variant={active ? "default" : "outline"}
                    aria-pressed={active}
                    onClick={() => toggleCampo(key)}
                  >
                    {label}
                  </Button>
                )
              })}
            </Field>
            <Field orientation="horizontal">
              <Switch
                checked={stellantis.checked}
                onCheckedChange={stellantis.onCheckedChange}
              />
              <FieldLabel>Stellantis</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Switch
                checked={revendedor.checked}
                onCheckedChange={revendedor.onCheckedChange}
              />
              <FieldLabel>Revendedor</FieldLabel>
            </Field>
          </FieldGroup>
        </CollapsibleContent>
      </Collapsible>
    </Field>
  )
}
