import { createRouteHandlerClient } from '@/lib/supabase/server-client'
import { NextResponse } from 'next/server'

export async function POST(
  request: Request,
  { params }: { params: { pollId: string } }
) {
  const supabase = createRouteHandlerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  const { data: existingVote } = await supabase
    .from('votes')
    .select()
    .eq('poll_id', params.pollId)
    .eq('user_id', user.id)
    .single()

  if (existingVote) {
    return NextResponse.json(
      { error: 'You have already voted' },
      { status: 409 }
    )
  }

  const { error } = await supabase.from('votes').insert({
    poll_id: params.pollId,
    user_id: user.id,
    option: await request.text()
  })

  if (error) {
    return NextResponse.json(
      { error: 'Failed to record vote' },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true })
}