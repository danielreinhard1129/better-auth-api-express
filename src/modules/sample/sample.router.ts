import { Router } from "express";
import { SampleController } from "./sample.controller";
import { requireSession, verifyRole } from "../../middlewares/guard.middleware";

export class SampleRouter {
  private router: Router;
  private sampleController: SampleController;

  constructor() {
    this.router = Router();
    this.sampleController = new SampleController();
    this.initializedRoutes();
  }

  private initializedRoutes = () => {
    this.router.get(
      "/",
      requireSession,
      verifyRole(["admin"]),
      this.sampleController.getSamples
    );
  };

  getRouter = () => {
    return this.router;
  };
}
