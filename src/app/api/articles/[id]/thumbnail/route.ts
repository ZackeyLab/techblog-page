import { getArticle } from "@/lib/article";
import { getObject } from "@/lib/storage";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const article = await getArticle(id);

    if (!article.thumbnail) {
        return new Response(null, { status: 404 });
    }

    const object = await getObject(article.thumbnail);

    if (!object.Body) {
        return new Response(null, { status: 404 });
    }

    return new Response(object.Body.transformToWebStream(), {
        headers: {
            "Content-Type": object.ContentType ?? "application/octet-stream",
        },
    });
}