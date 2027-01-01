import type { User } from "./user";
import type { Category } from "./category";
import type { Tag } from "./tag";

export type Article = {
    id: string;
    title: string;
    content: string;
    thumbnail: string | null;
    views: number;
    published_at: string | null;

    user: User;
    category: Category | null;
    tags: Tag[];
};

export type ArticleParams = {
    search?: string;
    category?: string;
    tag?: string;
    sort?: string;
    per_page?: number;
    page?: number;
};