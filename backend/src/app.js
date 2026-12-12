const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cookieParser())
const allowedOrigins = ['http://localhost:5173', process.env.CLIENT_URL] // Add your allowed origins here
app.use(cors({
    origin: (origin, callback) =>{
        if(!origin || allowedOrigins.includes(origin)){
            return callback(null, true)
        }
        return callback(new Error("Not allowed by CORS"))
    },
    credentials: true
}))

/**
 * - Routes Required
 */

const accountRouter = require("./routes/account.routes")
const authRouter = require("./routes/auth.routes")
const transactionRouter = require("./routes/transaction.routes")
const receiverRouter = require("./routes/receiver.routes")
const notificationRouter = require("./routes/notification.routes")
const adminRouter = require("./routes/admin.routes")
const healthRouter = require("./routes/health.routes")


/**
 * - Use Routes
 */
app.use("/api/auth", authRouter)
app.use("/api/accounts", accountRouter)
app.use("/api/transaction", transactionRouter)
app.use("/api/receiver", receiverRouter)
app.use("/api/notifications", notificationRouter)
app.use("/api/admin", adminRouter)
app.use("/api",healthRouter) // Health check route

module.exports = app
