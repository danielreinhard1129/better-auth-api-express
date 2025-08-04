import { Request, Response } from "express";
import { SampleService } from "./sample.service";

export class SampleController {
  private sampleService: SampleService;

  constructor() {
    this.sampleService = new SampleService();
  }

  getSamples = async (req: Request, res: Response) => {
    console.log(res.locals.session);

    const result = await this.sampleService.getSamples();
    res.status(200).send(result);
  };
}
