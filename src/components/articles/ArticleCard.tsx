import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/types/article";

type Props = {
    article: Article;
};

export default function ArticleCard({ article }: Props) {
    return (
        <Link
            href={`/articles/${article.id}`}
            className="flex flex-col bg-surface border border-border
                rounded-lg overflow-hidden transition-shadow hover:shadow-md"
        >
            {/* サムネイル */}
            <div className="relative aspect-video bg-primary-bg">
                {article.thumbnail ? (
                    <Image
                        src={`/api/articles/${article.id}/thumbnail`}
                        alt={article.title}
                        fill
                        unoptimized
                        className="object-cover"
                    />
                ) : (
                    <div className="h-full flex items-center justify-center
                        text-primary-soft">
                        No Image
                    </div>
                )}
            </div>

            {/* 記事情報 */}
            <div className="flex flex-col flex-1 gap-2 p-4">
                {article.category && (
                    <span className="text-xs">
                        {article.category.name}
                    </span>
                )}

                <h2 className="text-lg font-bold line-clamp-2">
                    {article.title}
                </h2>

                {/* タグ */}
                <div className="flex flex-wrap gap-1">
                    {article.tags.map((tag) => (
                        <span
                            key={tag.id}
                            className="px-2 py-1 text-xs rounded bg-primary-bg"
                        >
                            #{tag.name}
                        </span>
                    ))}
                </div>

                {/* 作成者・公開日 */}
                <div className="mt-auto flex justify-between items-center
                    text-xs text-primary-soft">
                    <span>{article.user.name}</span>

                    {article.published_at && (
                        <time dateTime={article.published_at}>
                            {new Date(article.published_at).toLocaleDateString(
                                "ja-JP",
                                { timeZone: "Asia/Tokyo" }
                            )}
                        </time>
                    )}
                </div>
            </div>
        </Link>
    );
}