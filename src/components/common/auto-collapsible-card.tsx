import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash, CircleChevronDown } from "lucide-react"
import { normalizarTexto } from "@/lib/utils"

interface AutoCollapsibleCardProps {
  defaultOpen?: boolean
  marcaNombre: string | null
  modeloNombre: string | null
  version?: string
  onRemove: () => void | null
  children: React.ReactNode
}

export const AutoCollapsibleCard = ({
  defaultOpen = false,
  marcaNombre,
  modeloNombre,
  version,
  onRemove,
  children,
}: AutoCollapsibleCardProps) => {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <Card className="gap-0 p-0">
        <CardHeader className="flex items-center justify-between bg-muted p-3">
          <CardTitle className="flex items-center gap-2">
            {marcaNombre && (
              <img
                src={`/marcas/logo-${normalizarTexto(marcaNombre)}.svg`}
                style={{
                  height: "32px",
                  width: "32px",
                  objectFit: "contain",
                }}
                alt={marcaNombre}
              />
            )}

            <span className="text-xl">
              {marcaNombre || modeloNombre ? (
                <>
                  <span className="font-bold">
                    {marcaNombre} {modeloNombre}
                  </span>{" "}
                  <span className="text-muted-foreground">{version}</span>
                </>
              ) : (
                <span className="text-muted-foreground">Sin completar</span>
              )}
            </span>
          </CardTitle>

          <div className="flex items-center gap-2">
            {onRemove && (
              <Button
                type="button"
                variant="destructive"
                size="icon"
                onClick={onRemove}
              >
                <Trash />
              </Button>
            )}

            <CollapsibleTrigger
              render={
                <Button variant="ghost" size="icon" className="size-8">
                  <CircleChevronDown className="group-data-panel-open/button:rotate-180" />
                </Button>
              }
            />
          </div>
        </CardHeader>

        <CollapsibleContent className="p-3">{children}</CollapsibleContent>
      </Card>
    </Collapsible>
  )
}
