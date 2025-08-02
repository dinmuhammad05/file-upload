import express from "express";

import { connectDB } from "./db/index.js";
import config from "./config/index.js";
import UploadRouter from "./routes/file-upload.route.js";

const app = express();

const PORT = config.PORT;

app.use(express.json());

app.use(UploadRouter);

await connectDB();

app.listen(PORT, () => console.log("server running on port:", PORT));
