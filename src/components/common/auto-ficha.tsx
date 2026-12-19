import type { AutoCliente } from "@/types"
import { Card, CardHeader, CardTitle } from "../ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible"
import { formatearMoneda, normalizarTexto } from "@/lib/utils"
import { Button } from "../ui/button"
import { CircleChevronDown } from "lucide-react"
import { TextCard } from "./text-card"
import { Separator } from "../ui/separator"

interface AutoFichaProps {
  auto: AutoCliente
}

interface DatoAuto {
  key: string
  label: string
  value: string | number | null
}

export const AutoFicha = ({ auto }: AutoFichaProps) => {
  const datos: DatoAuto[] = [
    { key: "anio", label: "Año", value: auto.anio },
    { key: "combustible", label: "Combustible", value: auto.combustible },
    { key: "motor", label: "Motor", value: auto.motor },
    { key: "caja", label: "Caja", value: auto.caja },
    {
      key: "kilometraje",
      label: "Kilometraje",
      value: auto.kilometraje,
    },
    { key: "color", label: "Color", value: auto.color },
  ]
  const precios: DatoAuto[] = [
    {
      key: "valorVenta",
      label: "Valor Venta",
      value: formatearMoneda(auto.valorVenta),
    },
    {
      key: "valorInfoAuto",
      label: "InfoAuto",
      value: formatearMoneda(auto.valorInfoAuto),
    },
    {
      key: "valorMercadoLibre",
      label: "Mercado Libre",
      value: formatearMoneda(auto.valorMercadoLibre),
    },
  ]

  return (
    <div id="auto-ficha">
      <Collapsible>
        <Card className="gap-0 p-0">
          <CardHeader className="flex items-center justify-between bg-muted p-3">
            <CardTitle className="flex items-center gap-2">
              <img
                src={`/marcas/logo-${normalizarTexto(auto.marca)}.svg`}
                style={{ height: "32px", width: "32px", objectFit: "contain" }}
              />
              <span className="text-xl">
                <span className="font-bold">
                  {auto.marca} {auto.modelo}
                </span>{" "}
                <span className="text-muted-foreground">{auto.version}</span>
              </span>
            </CardTitle>
            <CollapsibleTrigger
              render={
                <Button variant="ghost" size="icon" className="size-8">
                  <CircleChevronDown className="group-data-panel-open/button:rotate-180" />
                </Button>
              }
            />
          </CardHeader>
          <CollapsibleContent className="flex flex-col gap-3 p-3">
            <AutoFichaDatos datos={datos} />
            <Separator />
            <h2 className="font-semibold uppercase">Precios</h2>
            <AutoFichaDatos datos={precios} />
            <Separator />
            <TextCard
              label="Observaciones"
              text={auto.observaciones ?? "Sin observaciones."}
            />
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  )
}

const AutoFichaDatos = ({ datos }: { datos: DatoAuto[] }) => {
  return (
    <div id="auto-ficha-datos" className="grid grid-cols-12 gap-2">
      {datos.map(({ key, label, value }) => (
        <TextCard
          className={"col-span-12 md:col-span-4"}
          key={key}
          label={label}
          text={!value || value === "" ? "N/A" : value}
        />
      ))}
    </div>
  )
}
