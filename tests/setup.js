// globals (vitest.config test.globals): afterEach / vi without importing "vitest" here
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); localStorage.clear(); document.head.querySelectorAll("script[type='application/ld+json']").forEach((s) => s.remove()); });
