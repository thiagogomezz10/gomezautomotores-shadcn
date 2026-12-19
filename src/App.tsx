import { Navigate, Route, Routes } from "react-router"

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AdminPage } from "@/features/admin/AdminPage"
import { ClientesPage } from "@/features/clientes/ClientesPage"
import { ClienteFormPage } from "@/features/form/ClienteFormPage"
import { AppSidebar } from "@/features/sidebar/app-sidebar"
import { FichaPage } from "@/features/ficha/FichaPage"
import { NotFoundPage } from "@/features/not-found/NotFoundPage"

export function App() {
  return (
    <SidebarProvider>
      <SidebarInset>
        <Routes>
          <Route path="/" element={<Navigate to="/clientes" replace />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/clientes/nuevo" element={<ClienteFormPage />} />
          <Route path="/clientes/:id" element={<FichaPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </SidebarInset>
      <AppSidebar side="right" />
    </SidebarProvider>
  )
}

export default App
