import { normalizarTexto } from "@/lib/utils"
import type { AutoBusqueda, AutoCliente } from "@/types"
import { Badge } from "../ui/badge"

interface AutoCardProps {
  auto: AutoCliente | AutoBusqueda
}

function textoAnio(auto: AutoCliente | AutoBusqueda): string | null {
  if ("anio" in auto) {
    return auto.anio ? String(auto.anio) : null
  }
  const { anioMin, anioMax } = auto
  if (anioMin && anioMax) {
    return anioMin === anioMax ? String(anioMin) : `${anioMin}–${anioMax}`
  }
  if (anioMin) return `desde ${anioMin}`
  if (anioMax) return `hasta ${anioMax}`
  return null
}

export const AutoCard = ({ auto }: AutoCardProps) => {
  const anio = textoAnio(auto)

  return (
    <div className="flex gap-3 rounded-lg bg-muted p-3">
      <img
        style={{ height: 36, width: 36 }}
        src={`/marcas/logo-${normalizarTexto(auto.marca)}.svg`}
        onError={(e) => {
          e.currentTarget.src = "/marcas/logo-fallback.svg"
        }}
        alt={auto.marca}
      />
      <div className="flex items-center gap-2">
        <div>
          <span>{auto.marca} </span>
          <span className="font-bold">
            {auto.modelo} {auto.version}
          </span>
          {anio && (
            <>
              <span> • </span> <span>{anio}</span>
            </>
          )}
        </div>
        {"stockVirtual" in auto && auto.stockVirtual && (
          <Badge className="font-semibold">Stock Virtual</Badge>
        )}
      </div>
    </div>
  )
}
