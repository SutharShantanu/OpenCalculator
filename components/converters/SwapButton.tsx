import { ArrowLeftRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SwapButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="justify-self-center sm:self-end"
      aria-label="Swap From and To"
      title="Swap From and To"
      onClick={onClick}
    >
      <ArrowLeftRight className="rotate-90 sm:rotate-0" />
    </Button>
  )
}
