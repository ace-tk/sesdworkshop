import express, { Router } from "express";
import { BookRepository } from "../repositories/book.repository";
import { BookService } from "../services/book.service";
import { BookController } from "../controllers/book.controller";
import { authenticate } from "../shared/auth.middleware";

class BookRoutes {
    public path = "/books";
    public router: Router = express.Router();

    private controller: BookController;

    constructor() {
        const repository = new BookRepository();
        const service = new BookService(repository);
        this.controller = new BookController(service);
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(this.path, this.controller.listBooks);
        this.router.get(`${this.path}/:id`, this.controller.getBookById);

        this.router.post(this.path, authenticate, this.controller.createBook);
        this.router.put(`${this.path}/:id`, authenticate, this.controller.updateBook);
        this.router.delete(`${this.path}/:id`, authenticate, this.controller.deleteBook);
    }
}

export default BookRoutes;

