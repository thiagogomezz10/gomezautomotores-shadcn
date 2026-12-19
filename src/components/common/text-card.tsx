import { cn } from "@/lib/utils"

interface TextCardProps {
  label: string
  text?: string | number | null
  className?: string
}

export const TextCard = ({ label, text, className }: TextCardProps) => {
  return (
    <div className={cn("rounded-lg bg-muted p-3", className)}>
      <p className="font-bold text-muted-foreground uppercase">{label}</p>
      {text ? (
        <p>{text}</p>
      ) : (
        <span className="text-muted-foreground italic">-</span>
      )}
    </div>
  )
}
