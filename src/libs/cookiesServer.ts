"use server";

import { cookies } from "next/headers";
import { User } from "./types";

export async function loginAction(user: User) {
  const cookieStore = await cookies();

  cookieStore.set("name", user.name);
  cookieStore.set("role", user.role);
}

export async function clearCookies() {
  const cookieStore = await cookies();
  cookieStore.delete("name");
  cookieStore.delete("role");
}

export async function getUserCookie() {
  const cookieStore = await cookies();
  return {
    name: cookieStore.get("name"),
    role: cookieStore.get("role"),
  };
}
