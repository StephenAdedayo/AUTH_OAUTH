import app from "./app";
import dotenv from 'dotenv'
import { connectDB } from "./config/db";
import http from 'http'

dotenv.config()


async function startServer() {
    await connectDB()

    const server = http.createServer(app)

    server.listen(process.env.PORT, () => console.log(`Server started successfully on PORT ${process.env.PORT}`)
    )
}

 
startServer().catch(err => {
    console.error("Error while starting the server", err);
    process.exit(1)
})