import type { Cliente } from "@/types"
import { Header } from "./Header"
import { DatosCliente } from "./DatosCliente"
import { AutosBusqueda, AutosCliente } from "./DatosAutos"

interface FichaProps {
  cliente: Cliente
}

export const Ficha = ({ cliente }: FichaProps) => {
  return (
    <div className="grid grid-cols-12 gap-3">
      <div className="col-span-12">
        <Header {...cliente} />
      </div>
      <div className="col-span-4">
        <DatosCliente datos={cliente} />
      </div>
      <div className="col-span-8 flex flex-col gap-3">
        <AutosCliente autos={cliente.autos} />
        <AutosBusqueda
          autos={cliente.busca}
          observaciones={cliente.observacionesBusqueda}
        />
      </div>
    </div>
  )
}
