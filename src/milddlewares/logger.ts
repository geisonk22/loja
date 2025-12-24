import { NextFunction, Request, Response } from "express";
import fsPromise from "fs/promises";
import path from "path";

import validateEnv from "../utils/getEnv";
import { LogTipos } from "./loggerTypes";

function logger(tipo: LogTipos) {
  const env = validateEnv();
  const logsDir = path.join(process.cwd(), env.LOGGER_DIR);
  fsPromise.mkdir(logsDir, { recursive: true }).catch(console.error);

  if (tipo === "completo") {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const file = path.join(logsDir, "logs.log");
        const logMessage = `[${new Date().toISOString()}] Completo - ${req.method} ${req.url} HTTP/${req.httpVersion} User-Agent: ${req.headers["user-agent"]}\n`;
        await fsPromise.appendFile(file, logMessage);
        next();
      } catch (error) {
        console.error("Erro ao criar log completo:", error);
        next();
      }
    };
  } else {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const file = path.join(logsDir, "logs.log");
        const logMessage = `[${new Date().toISOString()}] Simples - ${req.method} ${req.url}\n`;
        await fsPromise.appendFile(file, logMessage);
        next();
      } catch (error) {
        console.error("Erro ao criar log simples:", error);
        next();
      }
    };
  }
}

export default logger;
