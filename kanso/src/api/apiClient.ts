const BASE_URL = (
  import.meta.env.PUBLIC_API_URL || "http://localhost:5555"
).replace(/\/+$/, "");



function apiUrl(path: string) {
  return `${BASE_URL}/${path.replace(/^\/+/, "")}`;
}

let refreshInFlight: Promise<boolean> | null = null;


async function parseResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) {
    return undefined as T;
  }

  const body = await response.text();

  if (!body) {
    return undefined as T;
  }

  if (response.headers.get("content-type")?.includes("application/json")) {
    return JSON.parse(body) as T;
  }

  return body as T;
}

export async function request<T>(
  path: string,
  options: RequestInit = {},
  alreadyRetried: boolean = false
): Promise<T> {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };


  try {
const response = await fetch(apiUrl(path), {
  ...options,
  headers,
  credentials: "include",
});
    if (response.ok) {
      return parseResponse<T>(response);
    }

    const status = response.status;

    if (status === 429) {
      throw new Error("Too many requests. Please try again later.");
    }

    if (status === 404) {
      throw new Error("Resource not found. Please check the URL or try again later.");
    }

    if (status === 500) {
      throw new Error("Internal server error. Please try again later.");
    }

    throw new Error(`HTTP_ERROR_${status}`);

  } catch (error) {
    // This catches hard network failures (e.g., internet dropped out entirely)
    if (error instanceof TypeError && error.message === "Failed to fetch") {
      throw new Error("Network error: Unable to reach the server. Please check your internet connection.");
    }
    // Re-throw so the UI mutation layer can catch it
    throw error;
  }
}