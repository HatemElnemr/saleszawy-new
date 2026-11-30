import { getApi, postApiRaw } from "./axios.client";
import type { AxiosRequestOptions } from "@/types/api";

export interface CommentDto {
  id: string | number;
  name: string;
  body: string;
  created_at?: string;
  avatar?: string | null;
  likes_count?: number;
}

export interface CreateCommentPayload {
  body: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function firstString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return value;
    }
  }

  return undefined;
}

function normalizeComment(value: unknown): CommentDto | null {
  if (!isRecord(value)) {
    return null;
  }

  const user = isRecord(value.user) ? value.user : undefined;
  const author = isRecord(value.author) ? value.author : undefined;

  const body = firstString(value.body, value.content, value.comment);
  if (!body) {
    return null;
  }

  const name =
    firstString(user?.name, author?.name, value.name, user?.username) ??
    "مستخدم";

  const likes = value.likes_count ?? value.likes;

  return {
    id:
      typeof value.id === "string" || typeof value.id === "number"
        ? value.id
        : name + body,
    name,
    body,
    ...(firstString(value.created_at, value.createdAt)
      ? { created_at: firstString(value.created_at, value.createdAt) }
      : {}),
    ...(firstString(user?.avatar, value.avatar, user?.image, value.image)
      ? { avatar: firstString(user?.avatar, value.avatar, user?.image, value.image) }
      : {}),
    ...(typeof likes === "number" ? { likes_count: likes } : {}),
  };
}

export function normalizeComments(payload: unknown): CommentDto[] {
  const candidates: unknown[] = [];

  if (Array.isArray(payload)) {
    candidates.push(...payload);
  } else if (isRecord(payload)) {
    if (Array.isArray(payload.comments)) {
      candidates.push(...payload.comments);
    }
    if (Array.isArray(payload.data)) {
      candidates.push(...payload.data);
    }
  }

  return candidates
    .map(normalizeComment)
    .filter((comment): comment is CommentDto => comment !== null);
}

function postPath(post: string | number): string {
  return `/posts/${encodeURIComponent(String(post))}/comments`;
}

export async function getPostComments(
  post: string | number,
  options: AxiosRequestOptions = {}
): Promise<CommentDto[]> {
  const response = await getApi<unknown>(postPath(post), options);
  return normalizeComments(response);
}

export async function createPostComment(
  post: string | number,
  payload: CreateCommentPayload,
  options: AxiosRequestOptions = {}
): Promise<CommentDto> {
  const response = await postApiRaw<unknown, CreateCommentPayload>(
    postPath(post),
    payload,
    options
  );

  const comment =
    normalizeComment(response) ??
    (isRecord(response)
      ? normalizeComment(response.comment) ?? normalizeComment(response.data)
      : null);

  if (!comment) {
    throw new Error("The comments endpoint returned an invalid response.");
  }

  return comment;
}
