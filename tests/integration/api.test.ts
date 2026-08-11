import { prisma } from '@/lib/db'

describe('API Integration Tests', () => {
  beforeAll(async () => {
    await prisma.$connect()
  })

  afterAll(async () => {
    await prisma.$disconnect()
  })

  test('GET /api/products returns products', async () => {
    const res = await fetch('/api/products')
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(Array.isArray(data)).toBe(true)
  })

  test('POST /api/auth/register creates user', async () => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'CONSUMER',
      }),
    })
    expect(res.status).toBe(201)
  })

  test('GET /api/dashboard/stats returns stats', async () => {
    const res = await fetch('/api/dashboard/stats')
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data).toHaveProperty('totalProducts')
    expect(data).toHaveProperty('totalOrders')
  })
})
