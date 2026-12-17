#!/usr/bin/env bash
set -euo pipefail

ENDPOINT="${VERIDONATE_MCP_URL:-https://veridonate.org/api/mcp}"
EIN="${1:-36-3673599}"

echo "1) Listing available MCP tools..."
curl -sS -X POST "$ENDPOINT" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
echo
echo

echo "2) Checking charity EIN $EIN..."
curl -sS -X POST "$ENDPOINT" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"check_charity\",\"arguments\":{\"ein\":\"$EIN\"}}}"
echo
