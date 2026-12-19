import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Spinner } from "@/components/ui/spinner"
import { ClienteCard } from "@/features/clientes/components/ClienteCard"
import { SearchBar } from "@/features/clientes/components/SearchBar"
import { useBuscarClientes } from "@/features/clientes/hooks/useBuscarClientes"
import { filtrosIniciales, type FiltrosForm } from "@/features/clientes/upload"
import { useEffect } from "react"
import { FormProvider, type SubmitHandler, useForm } from "react-hook-form"
import { User } from "lucide-react"
import { useNavigate } from "react-router"

export const ClientesPage = () => {
  const methods = useForm<FiltrosForm>({ defaultValues: filtrosIniciales })
  const { clientes, loading, error, buscar } = useBuscarClientes()
  const navigate = useNavigate()

  useEffect(() => {
    buscar(filtrosIniciales)
  }, [buscar])

  const onSearch: SubmitHandler<FiltrosForm> = (data) => {
    buscar({ ...data, pagination: { ...data.pagination, page: 1 } })
  }

  return (
    <div id="clientes">
      <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4">
        <h1 className="text-4xl font-bold">Clientes</h1>
        <span>
          <Button onClick={() => navigate("/clientes/nuevo")}>
            <User />
            Nuevo Cliente
          </Button>
          <SidebarTrigger className="-mr-1 rotate-180" />
        </span>
      </header>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSearch)}>
          <div className="content grid grid-cols-12 gap-4 p-4">
            <div className="col-span-12 md:col-span-3">
              <SearchBar />
            </div>

            <div className="col-span-12 grid auto-rows-min gap-4 md:col-span-9">
              {error ? (
                error
              ) : loading ? (
                <div className="flex items-center gap-2">
                  <Spinner className="size-12" />
                  <span className="h2">Cargando clientes...</span>
                </div>
              ) : clientes ? (
                clientes.map((c) => <ClienteCard key={c.id} cliente={c} />)
              ) : (
                ""
              )}
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  )
}
