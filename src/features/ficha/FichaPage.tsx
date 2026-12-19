import { useNavigate, useParams } from "react-router"
import { useCliente } from "./hooks/useCliente"
import { useEliminarCliente } from "./hooks/useEliminarCliente"
import { Spinner } from "@/components/ui/spinner"
import { useEffect } from "react"
import { Ficha } from "./components/Ficha"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { PageBreadcrumb } from "@/components/common/page-breadcrumb"
import { EliminarCliente } from "@/components/common/eliminar-cliente"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ArrowLeftIcon, PencilIcon } from "lucide-react"
import type { Cliente } from "@/types"

export const FichaPage = () => {
  const params = useParams()
  const navigate = useNavigate()
  const id = params.id
  const { cliente, loading, error, buscar } = useCliente(id)
  const { eliminando, errorEliminacion, eliminar } = useEliminarCliente()

  useEffect(() => {
    buscar()
  }, [buscar])

  const handleEliminar = async () => {
    if (!cliente) return
    const ok = await eliminar(cliente.id)
    if (ok) navigate("/clientes")
  }

  return (
    <div id="ficha-cliente">
      <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
        <h1 className="text-4xl font-bold">Ficha</h1>
        <SidebarTrigger className="-mr-1 ml-auto rotate-180" />
      </header>
      <div className="content">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <PageBreadcrumb
            items={[
              { label: "Clientes", to: "/clientes" },
              cliente
                ? { label: `${cliente.nombre} ${cliente.apellido}` }
                : { label: "Cargando..." },
            ]}
          />
          <FichaActions
            cliente={cliente}
            eliminando={eliminando}
            errorEliminacion={errorEliminacion}
            onEliminar={handleEliminar}
          />
        </div>
        <FichaContent cliente={cliente} loading={loading} error={error} />
      </div>
    </div>
  )
}

interface FichaActionsProps {
  cliente?: Cliente
  eliminando: boolean
  errorEliminacion: string | null
  onEliminar: () => void
}

const FichaActions = ({
  cliente,
  eliminando,
  errorEliminacion,
  onEliminar,
}: FichaActionsProps) => {
  const navigate = useNavigate()

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={() => navigate("/clientes")}>
        <ArrowLeftIcon data-icon="inline-start" />
        Volver
      </Button>
      <Tooltip>
        <TooltipTrigger render={<span className="inline-flex" tabIndex={0} />}>
          <Button variant="outline" size="sm" disabled>
            <PencilIcon data-icon="inline-start" />
            Editar
          </Button>
        </TooltipTrigger>
        <TooltipContent>Próximamente</TooltipContent>
      </Tooltip>
      {cliente && (
        <EliminarCliente
          nombre={`${cliente.nombre} ${cliente.apellido}`}
          eliminando={eliminando}
          error={errorEliminacion}
          onConfirm={onEliminar}
        />
      )}
    </div>
  )
}

interface FichaContentProps {
  cliente?: Cliente
  loading: boolean
  error: string | null
}

const FichaContent = ({ cliente, loading, error }: FichaContentProps) => {
  if (error) return <>{error}</>
  if (loading)
    return (
      <div className="flex items-center gap-2">
        <Spinner className="size-12" />
        <span className="h2">Cargando cliente...</span>
      </div>
    )
  if (cliente) return <Ficha cliente={cliente} />
  return null
}
