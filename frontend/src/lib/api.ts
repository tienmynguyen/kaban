const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

let token: string | null = null;

const request = async <T>(url: string, options?: RequestInit): Promise<T> => {
  if (!token && !url.includes("/auth/")) {
    // Nếu gọi API cần bảo mật mà chưa có token
    throw new Error("Access token là bắt buộc!");
    console.log("Request:", url, "Token:", token);
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    headers: {
      ...(options?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers
    },
    ...options
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Request failed: ${response.status}`);
  }
console.log("Request:", url, "Token:", token);
  return response.json();
};

export const api = {
  setToken: (newToken: string | null) => {
    token = newToken;
  },

  get: <T>(url: string) => request<T>(url),

  post: <T, D>(url: string, data: D) =>
    request<T>(url, {
      method: "POST",
      body: data instanceof FormData ? data : JSON.stringify(data)
    }),

  put: <T, D>(url: string, data: D) =>
    request<T>(url, {
      method: "PUT",
      body: data instanceof FormData ? data : JSON.stringify(data)
    }),

  patch: <T, D>(url: string, data: D) =>
    request<T>(url, {
      method: "PATCH",
      body: data instanceof FormData ? data : JSON.stringify(data)
    }),

  delete: <T>(url: string) => request<T>(url, { method: "DELETE" })
};
