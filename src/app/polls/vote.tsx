'use client'

import { useFormState } from 'react-dom'
import { Button } from '@/components/ui/button'
import { submitVote } from '@/lib/actions/votes'

export function Vote({ pollId, options }: { pollId: string; options: string[] }) {
  const [state, formAction] = useFormState(submitVote, null)

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="pollId" value={pollId} />
      
      <div className="space-y-2">
        {options.map((option, index) => (
          <Button
            key={index}
            type="submit"
            name="selectedOption"
            value={option}
            variant="outline"
            className="w-full justify-start"
          >
            {option}
          </Button>
        ))}
      </div>

      {state?.error && (
        <p className="text-sm font-medium text-destructive">{state.error}</p>
      )}
    </form>
  )
}