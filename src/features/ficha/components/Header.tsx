import { Card } from "@/components/ui/card"
import {
  RevendedorBadge,
  StellantisBadge,
} from "@/components/common/cliente-badge"
import { Avatar } from "@/components/ui/avatar"
import { User } from "lucide-react"
import { formatearFecha } from "@/lib/utils"

interface HeaderProps {
  nombre: string
  apellido: string
  stellantis: boolean
  revendedor: boolean
  fechaAlta: string
  fechaModificacion: string
}

export const Header = ({
  nombre,
  apellido,
  stellantis,
  revendedor,
  fechaAlta,
  fechaModificacion,
}: HeaderProps) => {
  return (
    <Card className="bg-brand p-4">
      <div className="grid grid-cols-2 justify-between">
        <div className="col-auto flex items-center justify-start text-white">
          <Avatar className="size-17" render={<User />}></Avatar>
          <div className="flex flex-col gap-1">
            <span className="text-4xl font-bold">
              {nombre} {apellido}
            </span>
            <div className="flex flex-col text-gray-300">
              <span className="text-xs">
                Última modificación:{" "}
                <span className="font-semibold">
                  {formatearFecha(fechaModificacion)}
                </span>
              </span>
              <span className="text-xs">
                Registrado:{" "}
                <span className="font-semibold">
                  {formatearFecha(fechaAlta)}
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="col-auto flex items-center justify-end gap-2">
          {stellantis && <StellantisBadge size="md" />}
          {revendedor && <RevendedorBadge size="md" />}
        </div>
      </div>
    </Card>
  )
}
