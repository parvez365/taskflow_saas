import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"

import { userRouters } from "./modules/users/user.route"

export const app = express()
const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cookieParser())
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is the root route!",
		author: "pz",
	})
})

app.use("/api/users", userRouters)
