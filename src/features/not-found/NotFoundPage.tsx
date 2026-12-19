import { Link } from "react-router"
import { Button } from "@/components/ui/button"

export const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-start gap-4 p-6">
      <h1 className="text-xl font-semibold">Página no encontrada</h1>
      <p className="text-muted-foreground">
        La dirección que buscás no existe.
      </p>
      <Button render={<Link to="/clientes" />}>Volver a clientes</Button>
    </div>
  )
}
