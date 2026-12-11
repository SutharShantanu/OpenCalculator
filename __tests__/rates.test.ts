/** @jest-environment node */
import { GET } from "../app/api/rates/route"

afterEach(() => jest.restoreAllMocks())

it("returns the provider's dated USD rates", async () => {
  const data = { base: "USD", date: "2026-12-11", rates: { USD: 1, EUR: 0.85 } }
  jest.spyOn(global, "fetch").mockResolvedValue(Response.json(data))
  const response = await GET()
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual(data)
})

it("returns a failure status if the provider is unavailable", async () => {
  jest.spyOn(console, "error").mockImplementation(() => {})
  jest
    .spyOn(global, "fetch")
    .mockResolvedValue(new Response(null, { status: 503 }))
  expect((await GET()).status).toBe(500)
})
