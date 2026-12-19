import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import NavDolar from "@/features/sidebar/nav-dolar"
import NavMain from "@/features/sidebar/nav-main"
import NavSites from "@/features/sidebar/nav-sites"
import { useDolarBlue } from "@/hooks/use-dolar-blue"
import {
  CarFront,
  DatabaseCog,
  Store,
  User,
  type LucideIcon,
} from "lucide-react"
import * as React from "react"

export interface Link {
  title: string
  url: string
  icon: LucideIcon
}

const SITIOS_RELACIONADOS: Link[] = [
  { title: "InfoAuto", url: "https://www.infoauto.com.ar/", icon: CarFront },
  {
    title: "Mercado Libre",
    url: "https://www.mercadolibre.com.ar/",
    icon: Store,
  },
]

const LINKS: Link[] = [
  { title: "Clientes", url: "/clientes", icon: User },
  { title: "Administración", url: "/admin", icon: DatabaseCog },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { dolar, loading, error, refetch } = useDolarBlue()

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <img
            src="/logo-gomez-automotores.png"
            alt="Logo Gómez Automotores"
            width="24"
            height="24"
          />
          <span className="text-lg font-semibold">Gómez Automotores</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={LINKS} />
        <Separator />
        <NavDolar
          dolar={dolar}
          loading={loading}
          error={error}
          refetch={refetch}
        />
        <Separator />
        <NavSites sites={SITIOS_RELACIONADOS} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
