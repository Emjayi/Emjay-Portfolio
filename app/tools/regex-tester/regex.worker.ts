export {};

self.addEventListener("message", (event: MessageEvent<{ pattern: string; text: string }>) => {
  try {
    const matches = event.data.text.match(new RegExp(event.data.pattern, "g")) ?? [];
    self.postMessage({ matches });
  } catch {
    self.postMessage({ error: "invalid" });
  }
});
self.postMessage({ ready: true });
