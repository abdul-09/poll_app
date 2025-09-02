'use client'

import { useFormState } from 'react-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { createPoll } from '@/lib/actions/polls'

export function PollForm() {
  const [state, formAction] = useFormState(createPoll, null)

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Input
          name="title"
          placeholder="Poll title"
          required
        />
      </div>
      
      <div>
        <Textarea
          name="description"
          placeholder="Poll description"
          required
        />
      </div>

      <div className="space-y-2">
        <Input
          name="option1"
          placeholder="Option 1"
          required
        />
        <Input
          name="option2"
          placeholder="Option 2"
          required
        />
      </div>

      <Button type="submit">Create Poll</Button>

      {state?.error && (
        <p className="text-sm font-medium text-destructive">{state.error}</p>
      )}
    </form>
  )
}