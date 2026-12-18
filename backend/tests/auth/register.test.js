const request = require('supertest');

jest.mock("../../src/services/email.service", () => ({
    sendEmailVerificationOtpEmail : jest.fn(),
    
}))

const {useTestDataBase} = require("../helpers/testDatabase")
const app = require("../../src/app")
const userModel = require("../../src/models/user.model")
const emailService = require("../../src/services/email.service")

useTestDataBase()

describe("POST /api/auth/register", () => {
    it("creates an unverified user and sends an OTP email", async ()=>{
        const userData = {
            name: "Test User",
            email: "test.user@example.com",
            password: "SecurePass123",
        }

        const response = await request(app).post("/api/auth/register").send(userData)

        expect(response.statusCode).toBe(201)

        expect(response.body).toMatchObject({
            message: "User Registered Successfully",
            user: {
                name: userData.name,
                email: userData.email,
            },
        })

        const createdUser = await userModel.findOne({email: userData.email}).select("+password +emailVerificationOtpHash")

        expect(createdUser).not.toBeNull()
        expect(createdUser.isVerified).toBe(false)
        expect(createdUser.password).not.toBe(userData.password)
        expect(await createdUser.comparePassword(userData.password)).toBe(true)
        expect(createdUser.emailVerificationOtpHash).toBeDefined()
        expect(emailService.sendEmailVerificationOtpEmail).toHaveBeenCalledWith(
            userData.email,
            userData.name,
            expect.any(String)
        )
    })
})