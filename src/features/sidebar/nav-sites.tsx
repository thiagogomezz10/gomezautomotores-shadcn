import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import type { Link } from "@/features/sidebar/app-sidebar"
import { ExternalLinkIcon } from "lucide-react"

interface NavSitesProps {
  sites: Link[]
}

const NavSites = ({ sites }: NavSitesProps) => {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Sitios relacionados</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {sites.map((site) => (
            <SidebarMenuItem key={site.title}>
              <SidebarMenuButton
                render={
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <site.icon />
                <span>{site.title}</span>
                <ExternalLinkIcon />
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

export default NavSites
