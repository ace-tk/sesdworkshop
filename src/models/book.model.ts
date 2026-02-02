export interface BookProps {
    id: string;
    title: string;
    author: string;
    description?: string;
    price: number;
    publishedYear?: number;
    isPublished: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export class Book implements BookProps {
    public id: string;
    public title: string;
    public author: string;
    public description?: string;
    public price: number;
    public publishedYear?: number;
    public isPublished: boolean;
    public createdAt: Date;
    public updatedAt: Date;

    constructor(props: Omit<BookProps, "createdAt" | "updatedAt">) {
        this.id = props.id;
        this.title = props.title;
        this.author = props.author;
        this.description = props.description;
        this.price = props.price;
        this.publishedYear = props.publishedYear;
        this.isPublished = props.isPublished;
        const now = new Date();
        this.createdAt = now;
        this.updatedAt = now;
    }

    public update(fields: Partial<Omit<BookProps, "id" | "createdAt">>): void {
        if (typeof fields.title === "string") {
            this.title = fields.title;
        }
        if (typeof fields.author === "string") {
            this.author = fields.author;
        }
        if (typeof fields.description !== "undefined") {
            this.description = fields.description;
        }
        if (typeof fields.price === "number") {
            this.price = fields.price;
        }
        if (typeof fields.publishedYear === "number") {
            this.publishedYear = fields.publishedYear;
        }
        if (typeof fields.isPublished === "boolean") {
            this.isPublished = fields.isPublished;
        }
        this.updatedAt = new Date();
    }
}

