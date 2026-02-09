import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config()

import authRoutes from "./src/routes/authRoutes.js";
import paymentRoutes from "./src/routes/paymentRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());


// const allowedOrigins = [
//   "https://3w-multiple-payment.vercel.app",
//   "https://3w-multiple-payment-lgbq1y5ta-khiladi19s-projects.vercel.app",
//   "http://localhost:5173",
// ];

// app.use(
//   cors({
//     origin: function (origin, callback) {
//       if (!origin) return callback(null, true);
//       if (allowedOrigins.includes(origin)) {
//         callback(null, true);
//       } else {
//         callback(new Error("Not allowed by CORS"));
//       }
//     },
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   })
// );

app.use(cors())

app.use("/api/auth", authRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/backend",(req,res)=>{
  res.send("backend is running")
})

export default app;
