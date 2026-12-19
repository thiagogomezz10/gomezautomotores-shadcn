import { Card, CardContent } from "@/components/ui/card"
import { useFormContext } from "react-hook-form"
import { ClienteFilters } from "@/features/clientes/components/ClienteFilters"
import { useSessionStorage } from "react-use"
import { Field, FieldSeparator } from "@/components/ui/field"
import { ButtonGroup } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AutoFilters } from "@/features/clientes/components/AutoFilters"
import type { FiltrosForm } from "@/features/clientes/upload"

const SearchInput = () => {
  const { register } = useFormContext<FiltrosForm>()
  return (
    <Field>
      <ButtonGroup>
        <Input
          id="input-button-group"
          placeholder="Ingrese para buscar..."
          {...register("query.texto")}
        />
        <Button variant="outline" type="submit">
          Buscar
        </Button>
      </ButtonGroup>
    </Field>
  )
}

export const SearchBar = () => {
  const [openCliente, setOpenCliente] = useSessionStorage(
    "ui:clienteFiltros",
    false
  )
  const [openAutos, setOpenAutos] = useSessionStorage("ui:autoFiltros", false)

  return (
    <Card>
      <CardContent className="flex flex-col gap-2">
        <SearchInput />
        <ClienteFilters open={openCliente} onOpenChange={setOpenCliente} />
        <FieldSeparator />
        <AutoFilters open={openAutos} onOpenChange={setOpenAutos} />
      </CardContent>
    </Card>
  )
}
