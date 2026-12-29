import { build } from "vite";
import { afterEach, expect, test, vi } from "vitest";

import { setLocale } from "../src/i18n";
import { importReplay } from "../src/import";

afterEach(() => {
  vi.unstubAllGlobals();
  setLocale("zh-CN");
});

test("the production importer ships without a second script to fetch on first use", async () => {
  // 开发服务器始终单独提供 Worker；检查生产构建，避免回退到断网后才请求脚本。
  const bundle = await build({
    logLevel: "silent",
    build: {
      write: false,
      rollupOptions: { input: "src/import/index.ts", preserveEntrySignatures: "strict" },
    },
  });
  if (!("output" in bundle)) throw new Error("Expected a single Vite build");
  expect(bundle.output.map(file => file.fileName)).toHaveLength(1);
});

test("a blocked worker constructor gives recovery steps", async () => {
  vi.stubGlobal("Worker", class {
    constructor() { throw new DOMException("blocked", "SecurityError"); }
  });
  await expect(importReplay(new Blob())).rejects.toThrow(/解析器.*刷新/);
});

test("an error event without a message gives localized recovery steps", async () => {
  setLocale("en");
  vi.stubGlobal("Worker", class {
    onerror!: (event: Event) => void;
    postMessage() { this.onerror(new Event("error")); }
    terminate() {}
  });
  await expect(importReplay(new Blob())).rejects.toThrow(/replay.*refresh/i);
});
