import { api } from "./api";
import type { Article, ArticleParams } from "@/types/article";
import type { Resource, Paginated } from "@/types/api";

export async function getArticles(params: ArticleParams = {}) {
    return api<Paginated<Article>>("/articles", params);
}

export async function getArticle(id: string) {
    const response = await api<Resource<Article>>(
        `/articles/${encodeURIComponent(id)}`
    );

    return response.data;
}