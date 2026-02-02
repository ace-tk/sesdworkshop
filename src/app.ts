import express, { Application } from "express";
import TodoRoutes from "./routes/todo.route";
import BookRoutes from "./routes/book.route";
import { errorHandler } from "./shared/error.middleware";

class App {
  public app: Application;
  public port: number = 8080;

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares() {
    this.app.use(express.json());
  }

  private initializeRoutes() {
    const todoRoutes = new TodoRoutes();
    this.app.use(todoRoutes.router);

    const bookRoutes = new BookRoutes();
    this.app.use(bookRoutes.router);
  }

  private initializeErrorHandling() {
    this.app.use(errorHandler);
  }
}

export default App;
