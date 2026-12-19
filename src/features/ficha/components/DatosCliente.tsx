import { TextCard } from "@/components/common/text-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Cliente } from "@/types"
import { NotebookPen } from "lucide-react"

const campos = [
  { key: "telefono_1", label: "Teléfono 1" },
  { key: "telefono_2", label: "Teléfono 2" },
  { key: "email", label: "Email" },
  { key: "domicilio", label: "Domicilio" },
  { key: "trabajo", label: "Trabajo" },
  { key: "recomendadoPor", label: "Recomendado por" },
] as const

interface DatosClienteProps {
  datos: Pick<Cliente, (typeof campos)[number]["key"]>
}

export const DatosCliente = ({ datos }: DatosClienteProps) => {
  return (
    <Card className="pt-0">
      <CardHeader className="bg-primary p-3">
        <CardTitle className="flex items-center gap-2 text-xl font-bold text-white">
          <NotebookPen />
          Datos del Cliente
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {campos.map((c) => (
          <TextCard key={c.key} label={c.label} text={datos[c.key]} />
        ))}
      </CardContent>
    </Card>
  )
}
