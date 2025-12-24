import dotenv from "dotenv";
import { cleanEnv, port, str } from "envalid";

dotenv.config({ quiet: true });

function getEnv() {
  return cleanEnv(process.env, {
    PORT: port({ default: 3322 }),
    NODE_ENV: str({
      choices: ["development", "production"],
      default: "development",
    }),
    LOGGER_DIR: str({ default: "logs" }),
  });
}

export default getEnv;
