import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from "@/components/ui/sidebar"
import { Spinner } from "@/components/ui/spinner"
import type { DolarBlue } from "@/hooks/use-dolar-blue"
import { BanknoteArrowDown, BanknoteArrowUp, RefreshCwIcon } from "lucide-react"

interface NavDolarProps {
  dolar: DolarBlue
  loading: boolean
  error: string | null
  refetch: () => void
}

const NavDolar = ({ dolar, loading, error, refetch }: NavDolarProps) => {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Precio Dólar</SidebarGroupLabel>
      <SidebarGroupContent>
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-2">
            <span className="flex items-center justify-start gap-2 text-sm text-muted-foreground">
              <BanknoteArrowDown />
              Compra
            </span>
            <span className="text-base font-semibold tabular-nums">
              {dolar.compra ? `$${dolar.compra}` : "—"}
            </span>
          </div>

          <div className="flex items-center justify-between px-2">
            <span className="flex items-center justify-start gap-2 text-sm text-muted-foreground">
              <BanknoteArrowUp />
              Venta
            </span>
            <span className="text-base font-semibold tabular-nums">
              {dolar.venta ? `$${dolar.venta}` : "—"}
            </span>
          </div>
        </div>

        <SidebarGroup>
          <Button
            variant="outline"
            size="sm"
            className="self-center"
            onClick={refetch}
            disabled={loading}
          >
            {loading ? (
              <Spinner data-icon="inline-start" />
            ) : (
              <RefreshCwIcon data-icon="inline-start" />
            )}
            {loading ? "Cargando..." : "Actualizar"}
          </Button>

          {dolar.fechaActualizacion && (
            <p className="p-2 text-center text-xs text-muted-foreground">
              Actualizado: {dolar.fechaActualizacion} hs
            </p>
          )}
        </SidebarGroup>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

export default NavDolar
