import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty"
import { FieldSet, FieldLegend } from "@/components/ui/field"
import { SearchX } from "lucide-react"

export const AutosBuscaForm = () => {
  return (
    <FieldSet>
      <FieldLegend>Autos en búsqueda</FieldLegend>
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SearchX />
          </EmptyMedia>
          <EmptyTitle>Sección en desarrollo</EmptyTitle>
          <EmptyDescription>
            Próximamente vas a poder registrar los autos que el cliente está
            buscando.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </FieldSet>
  )
}
