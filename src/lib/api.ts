const API_URL = process.env.API_URL;

export async function api<T>(path: string): Promise<T> {
    const response = await fetch(`${API_URL}${path}`, {
        headers: {
            Accept: "application/json",
        },
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
}