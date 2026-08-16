import express from 'express';
import authRoute from './routes/auth.routes';
import { errorHandler } from './middlewares/error.middleware';
import cookieParser from 'cookie-parser';

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/test", (req, res) => {
    res.send("test");
});

app.use("/api/auth", authRoute);

app.use(errorHandler);

export default app;