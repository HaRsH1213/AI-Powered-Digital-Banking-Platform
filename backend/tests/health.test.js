const request = require("supertest")
const request = require("supertest")

jest.mock("../src/services/email.service", () => ({
  sendEmailVerificationOtpEmail: jest.fn(),
}))

const app = require("../src/app")

describe("GET /api/health", () => {
  it("returns the API health status", async () => {
    const response = await request(app).get("/api/health")

    expect(response.statusCode).toBe(200)
    expect(response.body).toMatchObject({
      status: "ok",
      service: "NovaBank API",
    })
    expect(response.body.timestamp).toBeDefined()
  })
})