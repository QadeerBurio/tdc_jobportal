import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { vi } from "vitest";
import { AuthProvider } from "../src/auth";

// fetch answers by "METHOD /path" (the path without /api and the query); records every call
export function mockFetch(routes) {
  const calls = [];
  const fn = vi.fn(async (url, init = {}) => {
    const u = new URL(url, "https://jobs.gettdc.pk");
    const method = init.method || "GET";
    calls.push({ method, path: u.pathname, search: u.search, init });
    const key = `${method} ${u.pathname.replace(/^\/api/, "")}`;
    const hit = routes[key] ?? routes[`${method} *`];
    const [status, body] = typeof hit === "function" ? hit(u, init) : hit || [404, { code: "NOT_FOUND", message: "not found" }];
    return { ok: status >= 200 && status < 300, status, json: async () => body };
  });
  vi.stubGlobal("fetch", fn);
  return calls;
}

export function renderAt(path, routes, { user } = {}) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider initialUser={user}>
        <Routes>{routes}</Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}
export { Route };
