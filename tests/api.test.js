import { describe, expect, test } from "vitest";
import { api, ApiError, jobsApi } from "../src/api";
import { mockFetch } from "./helpers";

describe("api", () => {
  test("same origin /api, the jobs-site header, the cookie goes by itself (same-origin credentials)", async () => {
    const calls = mockFetch({ "POST /jobs-web/login": [200, { user: { name: "Sana" } }] });
    const r = await jobsApi.login("s@x.pk", "pw");
    expect(r.user.name).toBe("Sana");
    expect(calls[0].path).toBe("/api/jobs-web/login");
    expect(calls[0].init.headers["x-tdc-jobs"]).toBe("1");
    expect(calls[0].init.credentials).toBe("same-origin");
    expect(JSON.parse(calls[0].init.body)).toEqual({ email: "s@x.pk", password: "pw" });
  });
  test("an error carries the server's code", async () => {
    mockFetch({ "POST /jobs-web/login": [403, { code: "PARTNER_ACCOUNT", message: "Please use the partner portal", url: "https://gettdc.pk/login" }] });
    const e = await jobsApi.login("e@x.pk", "pw").catch((x) => x);
    expect(e).toBeInstanceOf(ApiError);
    expect(e.code).toBe("PARTNER_ACCOUNT");
    expect(e.data.url).toBe("https://gettdc.pk/login");
  });
  test("no network → a readable message", async () => {
    globalThis.fetch = async () => { throw new TypeError("Failed to fetch"); };
    const e = await api("/jobs-web/jobs").catch((x) => x);
    expect(e.code).toBe("NETWORK");
  });
});
