export type User = {
    id: string;
    name: string;
};

export type Category = {
    id: string;
    name: string;
};

export type Tag = {
    id: string;
    name: string;
};

export type Article = {
    id: string;
    title: string;
    content: string;
    thumbnail: string | null;
    views: number;
    published_at: string;

    user: User;
    category: Category | null;
    tags: Tag[];
};