# Veridonate MCP Server

[![Website](https://img.shields.io/badge/web-veridonate.org-0f6c45)](https://veridonate.org)
[![MCP Protocol](https://img.shields.io/badge/MCP-Streamable%20HTTP%20(2025--03--26)-blue)](https://veridonate.org/api/mcp)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1-green)](https://veridonate.org/openapi.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Remote **Model Context Protocol (MCP)** server for [Veridonate](https://veridonate.org) — verify **3.3M+ US 501(c)(3) charities** directly against IRS and state public records, Form 990 financials, governance ratings, impact evidence, and vetted cause funds.

- **Remote MCP Endpoint:** `https://veridonate.org/api/mcp`
- **Transport:** Streamable HTTP (`POST`, JSON-RPC 2.0, MCP protocol `2025-03-26`)
- **Authentication:** None required (free public access, 60 requests/minute per IP)
- **Independence:** No ads, no paid rankings, no donor data sales — every check traces to public IRS and state records with source dates.

---

## Available Tools

All tools are read-only (`readOnlyHint: true`).

| Tool | Parameters | Description |
|---|---|---|
| `search_charities` | `name` *(string, 2–200 chars)* | Search US charities in IRS records by name or 9-digit EIN. Returns up to 10 matches with EIN, location, and canonical Veridonate URL. |
| `check_charity` | `ein` *(string, 9 digits, with or without hyphen)* | Verify a US charity by EIN against IRS and state public records. Returns a citation-ready summary, legitimacy checks with sources & dates, Form 990 financial health and governance scores, independent evaluator mentions, impact evidence, and canonical URL. |
| `list_cause_funds` | *(none)* | List Veridonate's curated cause funds with holdings, percentage weights, and published selection methodology. |

---

## Quick Setup

### Claude Code

```bash
claude mcp add --transport http veridonate https://veridonate.org/api/mcp
```

### Claude Desktop / Claude.ai

- **Claude.ai (Connectors):** Go to **Settings → Connectors → Add custom connector** and enter:
  - **Name:** `Veridonate`
  - **URL:** `https://veridonate.org/api/mcp`
- **Claude Desktop (`claude_desktop_config.json`):**

```json
{
  "mcpServers": {
    "veridonate": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://veridonate.org/api/mcp"]
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "veridonate": {
      "url": "https://veridonate.org/api/mcp"
    }
  }
}
```

### VS Code / GitHub Copilot (`.vscode/mcp.json`)

```json
{
  "servers": {
    "veridonate": {
      "type": "http",
      "url": "https://veridonate.org/api/mcp"
    }
  }
}
```

### Windsurf (`mcp_config.json`)

```json
{
  "mcpServers": {
    "veridonate": {
      "serverUrl": "https://veridonate.org/api/mcp"
    }
  }
}
```

### Gemini CLI (`~/.gemini/settings.json`)

```json
{
  "mcpServers": {
    "veridonate": {
      "httpUrl": "https://veridonate.org/api/mcp"
    }
  }
}
```

### ChatGPT Actions / OpenAPI

Veridonate also publishes an OpenAPI 3.1 spec for Custom GPTs and REST clients:

- **OpenAPI 3.1 Spec:** `https://veridonate.org/openapi.json`
- **Developer Docs:** `https://veridonate.org/developers`
- **LLMs.txt:** `https://veridonate.org/llms.txt` and `https://veridonate.org/llms-full.txt`

---

## Example Prompts

Once connected to your AI assistant, try asking:

- *"Is Feeding America a legitimate 501(c)(3) charity? Check its EIN, financial health, and governance score on Veridonate."*
- *"Search Veridonate for charities named 'Veterans Relief' and check whether any have lost tax-exempt status or have lookalike name warnings."*
- *"What charities are in Veridonate's Hunger and Food cause fund, and how are they weighted?"*

---

## Example Response (`check_charity`)

```json
{
  "ein": "36-3673599",
  "name": "Feeding America",
  "summary": "Feeding America (EIN 36-3673599) is a 501(c)(3) charitable organization in Chicago, IL. It passes all 6 public-record legitimacy checks on Veridonate. On its 2025 Form 990, it reported $5.0 billion in revenue, spent 98% on programs and scores 57/100 for financial health and 100/100 for governance.",
  "page": "https://veridonate.org/charities/363673599",
  "location": { "city": "Chicago", "state": "IL" },
  "legitimacy": {
    "result": "pass",
    "checks": [ "..." ]
  },
  "ratings": {
    "based_on": { "form": "990", "year_ending": "2025-06" },
    "financial_health": { "score": 57, "band": "Fair" },
    "governance": { "score": 100, "band": "Strong" }
  }
}
```

Run the included zero-dependency smoke test scripts to test live responses directly:

```bash
./examples/verify_charity.sh
# or
node examples/verify_charity.mjs 36-3673599
```

---

## Data Sources & Citation Guidelines

Every check and score is traced to public government records (IRS Exempt Organizations Business Master File, IRS Publication 78, IRS Automatic Revocation List, IRS Form 990 e-filings, OFAC sanctions list, and state charity registries).

When citing results in an AI assistant or application:
- Link directly to the charity's canonical Veridonate page (`https://veridonate.org/charities/{ein}`).
- Include the Form 990 filing year and source record date; figures describe past public filings and are not tax or legal advice.

---

## Links

- Website: https://veridonate.org
- How We Verify: https://veridonate.org/how-we-verify
- How We Rate: https://veridonate.org/how-we-rate
- Public Data Research: https://veridonate.org/research
- REST API & OpenAPI Docs: https://veridonate.org/developers
- Contact: hello@veridonate.org
