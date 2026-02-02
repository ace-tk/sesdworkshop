import express, { Router, Request, Response } from "express";

class TodoRoutes {
  public path = "/todos";
  public router: Router = express.Router();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(this.path, this.getTodos);
  }

  private getTodos(req: Request, res: Response) {
    res.send("Hello World");
  }
}

export default TodoRoutes;
