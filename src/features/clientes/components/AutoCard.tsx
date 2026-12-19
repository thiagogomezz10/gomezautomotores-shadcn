import { AutoCard } from "@/components/common/auto-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { AutoBusqueda, AutoCliente } from "@/types"
import { Car, Search } from "lucide-react"

interface AutoBusquedaCardProps {
  autos: AutoBusqueda[]
}

interface AutoClienteCardProps {
  autos: AutoCliente[]
}

export const AutoBusquedaCard = ({ autos }: AutoBusquedaCardProps) => {
  return (
    <Card size="sm" className="h-fit pt-0">
      <CardHeader className="bg-gray-700 p-3">
        <CardTitle>
          <div className="flex gap-2 text-xl font-bold text-primary-foreground">
            <Search size={32} />
            Busca
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-2">
          {autos.length > 0 ? (
            autos.map((a) => <AutoCard key={a.id} auto={a} />)
          ) : (
            <span className="italic">No hay registro.</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export const AutoClienteCard = ({ autos }: AutoClienteCardProps) => {
  return (
    <Card size="sm" className="h-fit pt-0">
      <CardHeader className="bg-gray-700 p-3">
        <CardTitle>
          <div className="flex gap-2 text-xl font-bold text-primary-foreground">
            <Car size={32} />
            Autos
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-2">
          {autos.length > 0 ? (
            autos.map((a) => <AutoCard key={a.id} auto={a} />)
          ) : (
            <span className="italic">No hay registro.</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
