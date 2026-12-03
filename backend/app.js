import express from "express";
import morgan from "morgan";
import ownerRouter from "./routes/ownerRouter.js";
import petRouter from "./routes/petRouter.js";
import globalErrorHandling from "./middlewares/globalErrorHandling.js";
import notFoundMiddleware from "./middlewares/notFoundMiddleware.js";

const app= express()

app.use(morgan("dev"))
app.use(express.json())

app.use("/pet/user",ownerRouter)
app.use("",petRouter)

app.use(notFoundMiddleware)
app.use(globalErrorHandling)

export default app;