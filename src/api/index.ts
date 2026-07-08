import cors from "cors";
import express from "express";

import authRouter from "./routes/auth";

const app = express()
const port = process.env.PORT || 3333

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Running API and system ondoto api started successfully')
})

app.use(authRouter)

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})