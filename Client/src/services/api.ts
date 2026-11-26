import type { User, Message } from "../types/chat";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const payload = await response.json().catch(() => null) as ApiResponse<T> | null;

  if (!response.ok) {
    throw new Error(payload?.message || "Request failed");
  }

  return payload?.data as T;
}

function authHeaders(token: string): HeadersInit {
  return { Authorization: `Bearer ${token}` };
}

export const api = {
  async register(name: string, email: string, password: string) {
    return request<{ token?: string; refreshToken?: string; user: User }>("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role: "user" }),
    });
  },

  async login(email: string, password: string) {
    return request<{ token: string; refreshToken: string; user: User }>("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  },

  async getUsers(token: string) {
    return request<User[]>("/users", { headers: authHeaders(token) });
  },

  async createUser(token: string, userData: { name: string; email: string; password: string }) {
    return request<{ user: User }>("/users", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders(token) },
      body: JSON.stringify(userData),
    }).then((result) => result.user);
  },

  async updateUser(token: string, userId: string, updateData: { name?: string; email?: string; password?: string }) {
    return request<{ user: User }>(`/users/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders(token) },
      body: JSON.stringify(updateData),
    }).then((result) => result.user);
  },

  async deleteUser(token: string, userId: string) {
    return request<{ deleted: boolean }>(`/users/${userId}`, {
      method: "DELETE",
      headers: authHeaders(token),
    });
  },

  async getChatHistory(token: string, userId: string) {
    return request<{ messages: Message[] }>(`/chat/history/${userId}`, {
      headers: authHeaders(token),
    }).then((result) => result.messages);
  },

  async getUserCount(token: string) {
    const result = await request<{ totalUsers: number }>("/users/count", {
      headers: authHeaders(token),
    }).catch(() => ({ totalUsers: 0 }));
    return result.totalUsers;
  },

  async getChatCount(token: string) {
    const result = await request<{ totalChats: number }>("/chat/count", {
      headers: authHeaders(token),
    }).catch(() => ({ totalChats: 0 }));
    return result.totalChats;
  },
};
