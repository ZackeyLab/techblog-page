import { api } from "@/lib/api";
import ArticleCard from "@/components/articles/ArticleCard";
import type { Pagination } from "@/types/pagination";
import type { Article } from "@/types/article";


export default async function Home() {
    const articles = await api<Pagination<Article>>("/articles");

    return (
        <div className="grid grid-cols-1 mobile:grid-cols-2 wide:grid-cols-3 gap-4">
            {articles.data.map((article) => (
                <ArticleCard key={article.id} article={article} />
            ))}
        </div>
    );
}