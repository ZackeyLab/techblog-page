import { api } from "./api";
import type { Category } from "@/types/category";
import type { Resource } from "@/types/api";

export async function getCategories() {
    const response = await api<Resource<Category[]>>(
        "/categories"
    );

    return response.data;
}