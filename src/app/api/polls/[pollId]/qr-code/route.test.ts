import { NextRequest } from 'next/server'
import { GET } from './route'
import QRCode from 'qrcode'

describe('GET /api/polls/[pollId]/qr-code', () => {
  it('should generate a QR code', async () => {
    const mockRequest = {
      headers: {
        get: jest.fn().mockReturnValue('http://localhost:3000')
      }
    } as unknown as NextRequest
    
    const mockParams = { pollId: 'test-poll' }
    
    jest.spyOn(QRCode, 'toBuffer').mockResolvedValue(Buffer.from('test'))
    
    const response = await GET(mockRequest, { params: mockParams })
    
    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe('image/png')
    expect(response.headers.get('Cache-Control')).toBe('public, max-age=31536000, immutable')
  })
  
  it('should handle errors', async () => {
    const mockRequest = {
      headers: {
        get: jest.fn().mockReturnValue('http://localhost:3000')
      }
    } as unknown as NextRequest
    
    const mockParams = { pollId: 'test-poll' }
    
    jest.spyOn(QRCode, 'toBuffer').mockRejectedValue(new Error('Failed'))
    
    const response = await GET(mockRequest, { params: mockParams })
    
    expect(response.status).toBe(500)
  })
})