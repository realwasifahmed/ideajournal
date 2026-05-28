import { Lightbulb } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'

export default function EmptyState() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
        <Lightbulb className="h-6 w-6 text-slate-300" />
      </div>
      <h3 className="mt-4 text-base font-medium text-text-primary">
        No ideas yet
      </h3>
      <p className="mt-2 text-sm text-text-tertiary">
        Start documenting your first startup idea
      </p>
      <div className="mt-4">
        <Button onClick={() => navigate('/ideas/new')}>
          Create your first idea
        </Button>
      </div>
    </div>
  )
}
