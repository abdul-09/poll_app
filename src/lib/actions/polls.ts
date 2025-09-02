'use server'

import { createClient } from '@/lib/supabase/server-client'

type FormState = {
  error?: string
}

export async function createPoll(prevState: FormState | null, formData: FormData): Promise<FormState> {
  try {
    const supabase = createClient()
    
    const { error } = await supabase
      .from('polls')
      .insert({
        title: formData.get('title'),
        description: formData.get('description'),
        options: [
          formData.get('option1'),
          formData.get('option2')
        ]
      })
      .select()
      .single()

    if (error) throw error
    return { error: undefined }
  } catch (_error) {
    return { error: 'Failed to create poll. Please try again.' }
  }
}