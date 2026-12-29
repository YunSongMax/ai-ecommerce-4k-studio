#!/usr/bin/env node
/**
 * Open-Source 4K E-Commerce Product Scene & Multilingual Listing Generator
 * Powered by QuickRouter API (doubao-seedream-5-5-261028 / gpt-image-2 + qwen3.8-flash)
 */
import { mkdirSync, writeFileSync } from "node:fs";

const apiKey = process.env.QUICKROUTER_API_KEY;
if (!apiKey) {
  console.error("Missing QUICKROUTER_API_KEY. Try 125+ e-commerce templates online without login at https://studio.quickrouter.ai/templates/marketing");
  process.exit(1);
}

const product = process.argv[2] || "Matte titanium pour-over coffee kettle on warm walnut counter, morning sunbeams";

(async () => {
  mkdirSync("./catalog-out", { recursive: true });
  const copyRes = await fetch("https://api.quickrouter.ai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "qwen3.8-flash",
      messages: [
        { role: "user", content: `Write concise e-commerce hero headlines in English, Japanese, and Spanish for: ${product}` },
      ],
    }),
  });
  const copyJson = await copyRes.json();
  writeFileSync("./catalog-out/multilingual-copy.md", copyJson.choices?.[0]?.message?.content || "");
  console.log("Generated ./catalog-out/multilingual-copy.md");
})();
