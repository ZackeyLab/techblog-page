import { api } from "./api";
import type { Tag } from "@/types/tag";
import type { Resource } from "@/types/api";

export async function getTags() {
    const response = await api<Resource<Tag[]>>("/tags");

    return response.data;
}