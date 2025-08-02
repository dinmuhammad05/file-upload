import { config } from "dotenv";

config();

const configEnv = {
    MONGO_URI: String(process.env.MONGO_URI),
    PORT: Number(process.env.PORT),
};

export default configEnv;
