import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { PageBreadcrumb } from "@/components/common/page-breadcrumb"
import { ArrowLeftIcon, Save } from "lucide-react"
import { useNavigate } from "react-router"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CreateClienteFormDefaults } from "./defaults"
import {
  CreateClienteSchema,
  type CreateClienteSchemaType,
} from "./schemas/cliente"
import { DatosClienteForm } from "./components/DatosCliente"
import { AutosClienteForm } from "./components/AutosCliente"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AutosBuscaForm } from "./components/AutosBusca"
import { useState } from "react"

const TABS = ["cliente", "autos", "busca"] as const
type FormTab = (typeof TABS)[number]

export const ClienteFormPage = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<FormTab>(TABS[0])
  const methods = useForm<CreateClienteSchemaType>({
    defaultValues: CreateClienteFormDefaults,
    resolver: zodResolver(CreateClienteSchema),
  })

  // Control de las tabs con botones
  //   const index = TABS.indexOf(activeTab)
  //   const isFirst = index === 0
  //   const isLast = index === TABS.length - 1
  //
  //   const goNext = () => !isLast && setActiveTab(TABS[index + 1])
  //   const goBack = () => !isFirst && setActiveTab(TABS[index - 1])

  return (
    <FormProvider {...methods}>
      <div id="nuevo-cliente">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <h1 className="text-4xl font-bold">Nuevo cliente</h1>
          <SidebarTrigger className="-mr-1 ml-auto rotate-180" />
        </header>
        <form onSubmit={methods.handleSubmit((data) => console.log(data))}>
          <div className="content">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <PageBreadcrumb
                items={[
                  { label: "Clientes", to: "/clientes" },
                  { label: "Nuevo cliente" },
                ]}
              />
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/clientes")}
                >
                  <ArrowLeftIcon data-icon="inline-start" />
                  Volver
                </Button>
                <Button type="submit">
                  <Save data-icon="inline-start" />
                  Guardar
                </Button>
              </div>
            </div>

            <Tabs
              defaultValue="cliente"
              value={activeTab}
              onValueChange={(value) => setActiveTab(value)}
            >
              <TabsList className="my-2 w-full">
                <TabsTrigger value="cliente">Cliente</TabsTrigger>
                <TabsTrigger value="autos">Autos</TabsTrigger>
                <TabsTrigger value="busca">Busca</TabsTrigger>
              </TabsList>
              <TabsContent value="cliente">
                <DatosClienteForm />
              </TabsContent>
              <TabsContent value="autos">
                <AutosClienteForm />
              </TabsContent>
              <TabsContent value="busca">
                <AutosBuscaForm />
              </TabsContent>
            </Tabs>
            {/*TODO: Consultar por los botones. Quizas no sean necesarios.
            <div className="mt-6 flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={goBack}
                disabled={isFirst}
              >
                Back
              </Button>

              {isLast ? (
                <Button type="submit">Save</Button>
              ) : (
                <Button type="button" onClick={goNext}>
                  Next
                </Button>
              )}
            </div>*/}
          </div>
        </form>
      </div>
    </FormProvider>
  )
}
