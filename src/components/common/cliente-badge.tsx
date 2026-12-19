import type { VariantProps } from "class-variance-authority"
import { Badge, badgeVariants } from "@/components/ui/badge"
import { cn } from "cn"

export type ClienteBadgeSize = "sm" | "md" | "lg"

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"]

// El Badge base ya trae h-5 px-2 text-xs; sm = default, sin overrides
const badgeSizes: Record<ClienteBadgeSize, string> = {
  sm: "",
  md: "h-6 px-3 text-sm md:h-7 md:px-4 md:text-base", // escala a lg desde md+
  lg: "h-7 px-4 text-base",
}

interface ClienteBadgeProps {
  label: string
  size?: ClienteBadgeSize
  variant?: BadgeVariant
  className?: string
  title?: string
}

export const ClienteBadge = ({
  label,
  size = "sm",
  variant = "secondary",
  className,
  title,
}: ClienteBadgeProps) => (
  <Badge
    variant={variant}
    title={title ?? label}
    className={cn(badgeSizes[size], className)}
  >
    {label}
  </Badge>
)

export const StellantisBadge = ({ size = "sm" }: { size?: ClienteBadgeSize }) => (
  <ClienteBadge
    label="Stellantis"
    size={size}
    variant="secondary"
    className="font-semibold"
    title="Cliente corporativo Stellantis"
  />
)

export const RevendedorBadge = ({ size = "sm" }: { size?: ClienteBadgeSize }) => (
  <ClienteBadge
    label="Revendedor"
    size={size}
    variant="outline"
    className="border-primary-foreground/30 font-bold text-primary-foreground"
    title="Cliente revendedor"
  />
)
