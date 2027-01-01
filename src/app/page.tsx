import { getArticles } from "@/lib/article";
import ArticleCard from "@/components/articles/ArticleCard";

export default async function Home() {
    const articles = await getArticles();

    return (
        <div className="grid grid-cols-1 mobile:grid-cols-2 wide:grid-cols-3 gap-4">
            {articles.data.map((article) => (
                <ArticleCard key={article.id} article={article} />
            ))}
        </div>
    );
}