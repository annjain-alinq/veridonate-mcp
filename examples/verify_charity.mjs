#!/usr/bin/env node

const ENDPOINT = process.env.VERIDONATE_MCP_URL ?? "https://veridonate.org/api/mcp";
const ein = process.argv[2] ?? "36-3673599";

async function rpc(method, params, id) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

const init = await rpc(
  "initialize",
  { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "veridonate-example", version: "1.0.0" } },
  1,
);
console.log("Server:", init.result.serverInfo);

const tools = await rpc("tools/list", {}, 2);
console.log(
  "Tools:",
  tools.result.tools.map((t) => t.name),
);

const check = await rpc("tools/call", { name: "check_charity", arguments: { ein } }, 3);
console.log(check.result.content[0].text);
