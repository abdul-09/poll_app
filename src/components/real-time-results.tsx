'use client'

import { useEffect, useState } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import type { Vote } from '@/lib/types'

export function RealTimeResults({ pollId }: { pollId: string }) {
  const [votes, setVotes] = useState<Vote[]>([])
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  useEffect(() => {
    const channel = supabase
      .channel('votes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'votes', filter: `poll_id=eq.${pollId}` },
        (payload: { eventType: string; new: unknown }) => {
          if (payload.eventType === 'INSERT') {
            setVotes((current) => [...current, payload.new as Vote])
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [pollId, supabase])

  const voteCount = votes.reduce((acc, vote) => {
    acc[vote.option] = (acc[vote.option] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Real-time Results</h3>
      {Object.entries(voteCount).map(([option, count]) => (
        <div key={option} className="flex justify-between">
          <span>{option}</span>
          <span>{count} votes</span>
        </div>
      ))}
    </div>
  )
}