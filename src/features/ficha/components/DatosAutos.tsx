import { AutoFicha } from "@/components/common/auto-ficha"
import { BuscaFicha } from "@/components/common/busca-ficha"
import { TextCard } from "@/components/common/text-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { AutoBusqueda, AutoCliente } from "@/types"
import { CarFront, Search } from "lucide-react"

interface AutosClienteProps {
  autos: AutoCliente[]
}

interface AutosBusquedaProps {
  autos: AutoBusqueda[]
  observaciones: string | null
}

export const AutosCliente = ({ autos }: AutosClienteProps) => {
  return (
    <Card className="pt-0">
      <CardHeader className="bg-brand p-3">
        <CardTitle className="flex items-center gap-2 text-xl font-bold text-white">
          <CarFront />
          Autos
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {autos.length < 1 ? (
          <div className="items-center italic">No hay autos registrados.</div>
        ) : (
          autos.map((a) => <AutoFicha auto={a} key={a.id} />)
        )}
      </CardContent>
    </Card>
  )
}

export const AutosBusqueda = ({ autos, observaciones }: AutosBusquedaProps) => {
  return (
    <Card className="pt-0">
      <CardHeader className="bg-brand p-3">
        <CardTitle className="flex items-center gap-2 text-xl font-bold text-white">
          <Search />
          Busca
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {autos.length < 1 ? (
          <div className="items-center italic">No hay autos registrados.</div>
        ) : (
          autos.map((a) => <BuscaFicha auto={a} key={a.id} />)
        )}
        <Separator />
        <TextCard
          label="Observaciones"
          text={observaciones ?? "Sin observaciones."}
        />
      </CardContent>
    </Card>
  )
}
