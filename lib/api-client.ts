import { env } from "@/config/env";

type ApiOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export async function apiClient<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const { body, headers, ...rest } = options;

  const response = await fetch(
    `${env.apiUrl}${endpoint}`,
    {
      ...rest,

      // Important for cookie-based authentication
      credentials: "include",

      headers: {
        ...(body !== undefined
          ? { "Content-Type": "application/json" }
          : {}),
        ...headers,
      },

      body:
        body !== undefined
          ? JSON.stringify(body)
          : undefined,
    }
  );

  const contentType = response.headers.get("content-type");

  const data = contentType?.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new Error(
      typeof data === "object" && data !== null
        ? data.message || "Something went wrong"
        : data || "Something went wrong"
    );
  }

  return data as T;
}