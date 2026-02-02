import { Book, BookProps } from "../models/book.model";
import { BookQueryOptions, BookRepository } from "../repositories/book.repository";
import { HttpError } from "../utils/http-error";

export type CreateBookInput = Omit<BookProps, "id" | "createdAt" | "updatedAt">;
export type UpdateBookInput = Partial<Omit<BookProps, "id" | "createdAt" | "updatedAt">>;

export class BookService {
    constructor(private readonly repository: BookRepository) { }

    public createBook(input: CreateBookInput): Book {
        this.validateCreateInput(input);

        const id = this.generateId();
        return this.repository.create({
            ...input,
            id,
        });
    }

    public getBookById(id: string): Book {
        const book = this.repository.findById(id);
        if (!book) {
            throw new HttpError(404, "Book not found");
        }
        return book;
    }

    public listBooks(options: BookQueryOptions) {
        return this.repository.findAll(options);
    }

    public updateBook(id: string, input: UpdateBookInput): Book {
        if (!id) {
            throw new HttpError(400, "Book id is required");
        }

        if (Object.keys(input).length === 0) {
            throw new HttpError(400, "At least one field is required to update");
        }

        this.validateUpdateInput(input);

        const updated = this.repository.update(id, input);
        if (!updated) {
            throw new HttpError(404, "Book not found");
        }
        return updated;
    }

    public deleteBook(id: string): void {
        if (!id) {
            throw new HttpError(400, "Book id is required");
        }
        const deleted = this.repository.delete(id);
        if (!deleted) {
            throw new HttpError(404, "Book not found");
        }
    }

    private validateCreateInput(input: CreateBookInput): void {
        const errors: string[] = [];

        if (!input.title || typeof input.title !== "string") {
            errors.push("title is required and must be a string");
        }
        if (!input.author || typeof input.author !== "string") {
            errors.push("author is required and must be a string");
        }
        if (typeof input.price !== "number" || input.price < 0) {
            errors.push("price is required and must be a non-negative number");
        }
        if (typeof input.isPublished !== "boolean") {
            errors.push("isPublished is required and must be a boolean");
        }
        if (typeof input.publishedYear !== "undefined" && typeof input.publishedYear !== "number") {
            errors.push("publishedYear must be a number if provided");
        }

        if (errors.length > 0) {
            throw new HttpError(400, "Invalid request body", errors);
        }
    }

    private validateUpdateInput(input: UpdateBookInput): void {
        const errors: string[] = [];

        if (typeof input.title !== "undefined" && typeof input.title !== "string") {
            errors.push("title must be a string");
        }
        if (typeof input.author !== "undefined" && typeof input.author !== "string") {
            errors.push("author must be a string");
        }
        if (typeof input.price !== "undefined") {
            if (typeof input.price !== "number" || input.price < 0) {
                errors.push("price must be a non-negative number");
            }
        }
        if (typeof input.isPublished !== "undefined" && typeof input.isPublished !== "boolean") {
            errors.push("isPublished must be a boolean");
        }
        if (typeof input.publishedYear !== "undefined" && typeof input.publishedYear !== "number") {
            errors.push("publishedYear must be a number");
        }

        if (errors.length > 0) {
            throw new HttpError(400, "Invalid request body", errors);
        }
    }

    private generateId(): string {
        return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
    }
}

