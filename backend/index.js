// server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './config/db.js';
import authRouter from './routes/auth.routes.js';
import cookieParser from "cookie-parser";
import userRouter from './routes/user.routes.js';
import creatorRouter from "./routes/creator.routes.js";
import postRouter from './routes/post.routes.js';
import paidDownloadPost from './routes/paid.download.post.routes.js';
import adminLogInRouter from './routes/admin.logIn.routes.js';
import adminRouter from './routes/admin.routes.js';
import contactRouter from './routes/contact.routes.js';

const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      "https://quickbiteimage.onrender.com",
      "http://localhost:5173"
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/creator", creatorRouter);
app.use('/api/posts', postRouter);
app.use('/api/paid-post-download', paidDownloadPost);

app.use('/api/admin-login', adminLogInRouter);
app.use('/api/admin', adminRouter);

app.use('/api/contacts', contactRouter);

app.get("/", (req, res) => res.send("Working server!"));

app.listen(PORT, () => {
  connectDB();
  console.log(`Server running on http://localhost:${PORT}`);
});