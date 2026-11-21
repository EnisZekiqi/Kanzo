const BASE_URL = (
  import.meta.env.PUBLIC_API_URL || "http://localhost:5555"
).replace(/\/+$/, "");


export class ApiError extends Error {
  status: number
  data: unknown

  constructor(message: string, status: number, data?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}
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
  alreadyRetried = false
): Promise<T> {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  const response = await fetch(apiUrl(path), {
    ...options,
    headers,
    credentials: 'include',
  })

  const body = await response.text()

  let data: unknown = body

  try {
    data = body ? JSON.parse(body) : undefined
  } catch {
    // Response was plain text
  }

  if (!response.ok) {
    const message =
      typeof data === 'object' &&
      data !== null &&
      'error' in data &&
      typeof data.error === 'string'
        ? data.error
        : `Request failed with status ${response.status}`

    throw new ApiError(message, response.status, data)
  }

  return data as T
}