// @vitest-environment node
import { describe, expect, it, vi, beforeEach } from "vitest";

vi.mock("@/lib/env", () => ({
  serverEnv: {
    EXTERNAL_API_BASE_URL: "https://api.example.com",
    EXTERNAL_API_KEY: "test-key",
  },
}));

import { apiFetch } from "./client";
import { ApiError } from "./errors";

describe("apiFetch", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("attaches the bearer token and base URL, and parses JSON", async () => {
    const fetchMock = vi.spyOn(global, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ id: 1 }), { status: 200 })
    );

    const result = await apiFetch<{ id: number }>("/users/1");

    expect(result).toEqual({ id: 1 });
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe("https://api.example.com/users/1");
    expect((init?.headers as Record<string, string>).Authorization).toBe("Bearer test-key");
  });

  it("serializes searchParams onto the URL", async () => {
    const fetchMock = vi
      .spyOn(global, "fetch")
      .mockResolvedValue(new Response(JSON.stringify([]), { status: 200 }));

    await apiFetch("/users", { searchParams: { page: 2, active: true } });

    const [url] = fetchMock.mock.calls[0];
    expect(String(url)).toBe("https://api.example.com/users?page=2&active=true");
  });

  it("throws ApiError with status and body on a non-ok response", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ message: "Not found" }), { status: 404 })
    );

    await expect(apiFetch("/users/999")).rejects.toMatchObject({
      status: 404,
      body: { message: "Not found" },
    });
    await expect(apiFetch("/users/999")).rejects.toBeInstanceOf(ApiError);
  });

  it("returns undefined for 204 No Content", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue(new Response(null, { status: 204 }));

    const result = await apiFetch("/users/1", { method: "DELETE" });

    expect(result).toBeUndefined();
  });
});
