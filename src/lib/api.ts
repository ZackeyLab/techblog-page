import "server-only";

export async function api<T>(
    path: string,
    params: Record<string, string | number | undefined> = {}
): Promise<T> {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
            query.set(key, String(value));
        }
    });

    const url = `${process.env.API_URL}${path}`;
    const search = query.toString();

    const response = await fetch(
        search ? `${url}?${search}` : url,
        {
            cache: "no-store",
            headers: {
                Accept: "application/json",
            },
        }
    );

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
}