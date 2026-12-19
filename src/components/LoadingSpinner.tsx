import { LoaderCircle } from 'lucide-react'

type LoadingSpinnerProps = {
  label: string
}

export default function LoadingSpinner({ label }: LoadingSpinnerProps) {
  return (
    <div role="status" className="flex justify-center py-8">
      <LoaderCircle
        aria-hidden="true"
        className="h-8 w-8 animate-spin text-[#C1694F]"
        strokeWidth={1.8}
      />
      <span className="sr-only">{label}</span>
    </div>
  )
}
