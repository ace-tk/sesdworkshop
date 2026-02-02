import { Request, Response, NextFunction } from "express";
import { BookService } from "../services/book.service";
import { BookQueryOptions } from "../repositories/book.repository";

export class BookController {
    constructor(private readonly service: BookService) { }

    public createBook = (req: Request, res: Response, next: NextFunction) => {
        try {
            const book = this.service.createBook(req.body);
            res.status(201).json(book);
        } catch (error) {
            next(error);
        }
    };

    public getBookById = (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = String(req.params.id);
            const book = this.service.getBookById(id);
            res.json(book);
        } catch (error) {
            next(error);
        }
    };

    public listBooks = (req: Request, res: Response, next: NextFunction) => {
        try {
            const { search, minPrice, maxPrice, isPublished, sortBy, sortOrder, page, limit } = req.query;

            const options: BookQueryOptions = {
                search: typeof search === "string" ? search : undefined,
                minPrice: typeof minPrice === "string" ? Number(minPrice) : undefined,
                maxPrice: typeof maxPrice === "string" ? Number(maxPrice) : undefined,
                isPublished:
                    typeof isPublished === "string"
                        ? isPublished.toLowerCase() === "true"
                            ? true
                            : isPublished.toLowerCase() === "false"
                                ? false
                                : undefined
                        : undefined,
                sortBy: typeof sortBy === "string" ? (sortBy as BookQueryOptions["sortBy"]) : undefined,
                sortOrder: typeof sortOrder === "string" ? (sortOrder as "asc" | "desc") : undefined,
                page: typeof page === "string" ? Number(page) : undefined,
                limit: typeof limit === "string" ? Number(limit) : undefined,
            };

            const result = this.service.listBooks(options);
            res.json(result);
        } catch (error) {
            next(error);
        }
    };

    public updateBook = (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = String(req.params.id);
            const updated = this.service.updateBook(id, req.body);
            res.json(updated);
        } catch (error) {
            next(error);
        }
    };

    public deleteBook = (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = String(req.params.id);
            this.service.deleteBook(id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    };
}

