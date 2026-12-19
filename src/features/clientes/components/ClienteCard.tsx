import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { RevendedorBadge, StellantisBadge } from "@/components/common/cliente-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TextCard } from "@/components/common/text-card"
import type { Cliente } from "@/types"
import { AutoBusquedaCard, AutoClienteCard } from "./AutoCard"
import { User } from "lucide-react"
import { useNavigate } from "react-router"
interface ClienteCardProps {
  cliente: Cliente
}

type ClienteCardKeys = "telefono_1" | "telefono_2" | "trabajo"

const camposClienteCard: { key: ClienteCardKeys; label: string }[] = [
  { key: "telefono_1", label: "Teléfono 1" },
  { key: "telefono_2", label: "Teléfono 2" },
  { key: "trabajo", label: "Trabajo" },
]

export const ClienteCard = ({ cliente }: ClienteCardProps) => {
  const {
    id,
    nombre,
    apellido,
    stellantis,
    revendedor,
    autos = [],
    busca = [],
  } = cliente

  const navigate = useNavigate()

  return (
    <Card className="mb-4 pt-0 shadow-2xs">
      <CardHeader className="flex items-center justify-between gap-3 bg-primary p-4 text-primary-foreground">
        <div className="flex flex-wrap items-center gap-2">
          <Avatar className="size-8" render={<User />}></Avatar>
          <CardTitle>
            <Button
              variant="link"
              onClick={() => navigate(`/clientes/${id}`)}
              title={`Ver ficha de ${nombre} ${apellido}`}
              className="h-auto p-0 text-3xl font-bold text-inherit no-underline hover:no-underline hover:opacity-70"
            >
              {nombre} {apellido}
            </Button>
          </CardTitle>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {stellantis && <StellantisBadge size="sm" />}
          {revendedor && <RevendedorBadge size="sm" />}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
          {camposClienteCard.map(({ key, label }) => (
            <TextCard key={key} label={label} text={cliente[key]} />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
          <AutoClienteCard autos={autos} />
          <AutoBusquedaCard autos={busca} />
        </div>
      </CardContent>
    </Card>
  )
}
