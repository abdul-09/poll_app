import { NextRequest } from 'next/server'
import { POST } from './route'
import { createRouteHandlerClient } from '@supabase/ssr'

jest.mock('@supabase/ssr')

describe('POST /api/polls/[pollId]/vote', () => {
  it('should require authentication', async () => {
    const mockRequest = {} as NextRequest
    const mockParams = { pollId: 'test-poll' }
    
    const mockSupabase = {
      auth: {
        getUser: jest.fn().mockResolvedValue({ data: { user: null } })
      }
    }
    ;(createRouteHandlerClient as jest.Mock).mockReturnValue(mockSupabase)
    
    const response = await POST(mockRequest, { params: mockParams })
    
    expect(response.status).toBe(401)
  })
  
  it('should prevent duplicate votes', async () => {
    const mockRequest = {} as NextRequest
    const mockParams = { pollId: 'test-poll' }
    
    const mockSupabase = {
      auth: {
        getUser: jest.fn().mockResolvedValue({ data: { user: { id: 'user-1' } } }),
      },
      from: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      eq: jest.fn().mockReturnThis(),
      single: jest.fn().mockResolvedValue({ data: { id: 'existing-vote' } })
    }
    ;(createRouteHandlerClient as jest.Mock).mockReturnValue(mockSupabase)
    
    const response = await POST(mockRequest, { params: mockParams })
    
    expect(response.status).toBe(409)
  })
})