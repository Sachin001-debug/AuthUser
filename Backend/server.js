import express from "express";
import connecctDb from "./db.js";
import userRouter from "./Router/userRoute.js";
import dotenv from "dotenv";
import cors from "cors";
import updateRouter from "./Router/userUpdateRoute.js";

dotenv.config();

const app = express();
const port = process.env.PORT;

// ✅ MIDDLEWARES
app.use(cors()); 
app.use(express.json());

connecctDb();

// API routes
app.use("/api/user", userRouter);
app.use("/api/user/update", updateRouter)

app.get("/", (req, res) => {
  res.json({ success: true, message: "Server Started!!" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
