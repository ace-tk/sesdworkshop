import { Book, BookProps } from "../models/book.model";

export interface BookQueryOptions {
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    isPublished?: boolean;
    sortBy?: keyof Pick<BookProps, "title" | "author" | "price" | "publishedYear" | "createdAt">;
    sortOrder?: "asc" | "desc";
    page?: number;
    limit?: number;
}

export class BookRepository {
    private books: Book[] = [];

    public create(data: Omit<BookProps, "createdAt" | "updatedAt">): Book {
        const book = new Book(data);
        this.books.push(book);
        return book;
    }

    public findById(id: string): Book | undefined {
        return this.books.find((book) => book.id === id);
    }

    public update(id: string, fields: Partial<Omit<BookProps, "id" | "createdAt">>): Book | undefined {
        const book = this.findById(id);
        if (!book) {
            return undefined;
        }
        book.update(fields);
        return book;
    }

    public delete(id: string): boolean {
        const index = this.books.findIndex((book) => book.id === id);
        if (index === -1) {
            return false;
        }
        this.books.splice(index, 1);
        return true;
    }

    public findAll(options: BookQueryOptions = {}): { data: Book[]; total: number; page: number; limit: number } {
        const {
            search,
            minPrice,
            maxPrice,
            isPublished,
            sortBy = "createdAt",
            sortOrder = "asc",
            page = 1,
            limit = 10,
        } = options;

        let filtered = [...this.books];

        if (typeof search === "string" && search.trim() !== "") {
            const term = search.toLowerCase();
            filtered = filtered.filter(
                (book) =>
                    book.title.toLowerCase().includes(term) ||
                    book.author.toLowerCase().includes(term) ||
                    (book.description && book.description.toLowerCase().includes(term)),
            );
        }

        if (typeof minPrice === "number") {
            filtered = filtered.filter((book) => book.price >= minPrice);
        }

        if (typeof maxPrice === "number") {
            filtered = filtered.filter((book) => book.price <= maxPrice);
        }

        if (typeof isPublished === "boolean") {
            filtered = filtered.filter((book) => book.isPublished === isPublished);
        }

        filtered.sort((a, b) => {
            const aVal = a[sortBy];
            const bVal = b[sortBy];

            if (aVal == null || bVal == null) return 0;

            if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
            if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
            return 0;
        });

        const total = filtered.length;
        const safeLimit = limit > 0 ? limit : 10;
        const safePage = page > 0 ? page : 1;
        const start = (safePage - 1) * safeLimit;
        const end = start + safeLimit;

        const paginated = filtered.slice(start, end);

        return {
            data: paginated,
            total,
            page: safePage,
            limit: safeLimit,
        };
    }
}

