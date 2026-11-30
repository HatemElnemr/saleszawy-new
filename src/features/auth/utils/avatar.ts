import { axiosInstance } from "@/lib/api/axios.client";
import type { AuthUser } from "@/types/auth";

const AVATAR_KEYS = [
  "avatar",
  "avatar_url",
  "image",
  "image_url",
  "photo",
  "picture",
  "profile_image",
] as const;

function resolveImageUrl(value: string): string {
  try {
    return new URL(value, axiosInstance.defaults.baseURL).toString();
  } catch {
    return value;
  }
}

export function getAvatarUrl(user: AuthUser | null | undefined): string | null {
  if (!user) {
    return null;
  }

  for (const key of AVATAR_KEYS) {
    const value = user[key];
    if (typeof value === "string" && value.trim()) {
      return resolveImageUrl(value);
    }
  }

  for (const nestedKey of ["user", "profile", "data"] as const) {
    const nested = user[nestedKey];
    if (nested && typeof nested === "object" && !Array.isArray(nested)) {
      const url = getAvatarUrl(nested as AuthUser);
      if (url) {
        return url;
      }
    }
  }

  return null;
}

export function getAvatarInitial(user: AuthUser | null | undefined): string {
  const source = user?.name ?? user?.username ?? user?.email ?? "?";
  if (typeof source !== "string" || !source.trim()) {
    return "?";
  }

  return source.trim().charAt(0).toUpperCase();
}

export function getDisplayName(user: AuthUser | null | undefined): string {
  if (!user) {
    return "حسابي";
  }

  const name = user.name ?? user.username;
  if (typeof name === "string" && name.trim()) {
    return name;
  }

  return typeof user.email === "string" ? user.email : "حسابي";
}
