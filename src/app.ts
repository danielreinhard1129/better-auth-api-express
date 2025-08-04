import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express, { Express } from "express";
import { BASE_URL_WEB, PORT } from "./config/env";
import { auth } from "./lib/auth";
import { errorMiddleware } from "./middlewares/error.middleware";
import { SampleRouter } from "./modules/sample/sample.router";

export class App {
  app: Express;

  constructor() {
    this.app = express();
    this.configure();
    this.routes();
    this.handleError();
  }

  private configure() {
    this.app.use(
      cors({
        origin: BASE_URL_WEB, // Replace with your frontend's origin
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
      })
    );
    this.app.all("/api/auth/{*any}", toNodeHandler(auth));
    this.app.use(express.json());
  }

  private routes() {
    const sampleRouter = new SampleRouter();

    this.app.use("/samples", sampleRouter.getRouter());
  }

  private handleError() {
    this.app.use(errorMiddleware);
  }

  public start() {
    this.app.listen(PORT, () => {
      console.log(`Server running on port: ${PORT}`);
    });
  }
}
