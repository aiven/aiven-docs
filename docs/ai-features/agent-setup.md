---
title: Build with AI agents
description: Use AI coding agents to create managed PostgreSQL databases
  on Aiven without signing up, or connect agents to your Aiven account
  to manage services.
keywords:
  - AI coding agent
  - AI agents
  - Aiven MCP server
  - Aiven CLI
  - agent setup
  - PostgreSQL without signing up
  - Aiven plugin
---

import RelatedPages from "@site/src/components/RelatedPages";

Use your AI coding agent to create databases, connect applications, and manage Aiven services.

- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql):
  Build and test applications with Aiven for PostgreSQL without an Aiven account.
- [Connect your AI coding agent to Aiven](#connect-your-ai-coding-agent-to-aiven):
  Create and manage services in your Aiven projects.
- [Install the Aiven plugin](/docs/ai-features/aiven-plugin):
  Configure access to the Aiven MCP server and install Aiven agent skills.

## Connect your AI coding agent to Aiven

Connect your agent to Aiven using the hosted Aiven Model Context Protocol (MCP)
server, the Aiven CLI, or both.

If your agent supports the [Aiven plugin](/docs/ai-features/aiven-plugin),
use it to configure access to the Aiven MCP server and install
Aiven agent skills. The plugin doesn't install the Aiven CLI.

You can [set up access with your agent](#set-up-access-with-your-agent)
or [set up the tools manually](#set-up-aiven-tools-manually).

To restrict what your agent can do through Aiven MCP, use
[read-only mode](/docs/tools/mcp-server#read-only-mode) or
[service scopes](/docs/tools/mcp-server#limit-tool-access).

If your agent is already connected to Aiven,
[verify your setup](#verify-your-setup).

### Prerequisites

You need an [Aiven account](https://console.aiven.io/signup).

To use the hosted Aiven MCP server, your organization must allow MCP
connections. See the
[Aiven MCP prerequisites](/docs/tools/mcp-server#prerequisites).

### Set up access with your agent

1. In your AI coding agent, enter the following prompt:

   ```text
   Set up access to my Aiven account so I can build applications
   and manage Aiven services.

   First, check whether you already have access through the
   Aiven CLI or the Aiven MCP server. Reuse existing authenticated
   tools.

   If you don't have access, configure a supported tool in
   your current client or execution environment:

   - For MCP, use the hosted server at https://mcp.aiven.live/mcp
     with OAuth. Follow https://aiven.io/docs/tools/mcp-server.md.
   - If you can run shell commands, install and authenticate
     the Aiven CLI. Follow https://aiven.io/docs/tools/cli.md.

   If a Markdown documentation URL is unavailable, try the
   corresponding URL without the .md extension.

   Configure access based on my intended tasks and the
   permissions required. Ask me if you need more information
   to determine the appropriate access level.

   Tell me when I need to sign in or complete a step manually.
   Don't ask me to share passwords or authentication tokens
   in the chat.

   Verify access by listing my Aiven projects. If you can't
   complete the setup or verify access, explain why.
   ```

   If your agent can't complete the setup,
   [set up the Aiven tools manually](#set-up-aiven-tools-manually).

1. If authentication is required, follow your agent's instructions:

   - **Aiven MCP server:** Sign in to Aiven in your browser and
     authorize access when prompted.
   - **Aiven CLI:** Follow the
     [CLI authentication instructions](/docs/tools/cli#authenticate-with-the-aiven-cli)
     to authenticate in your terminal.

   Don't share passwords or authentication tokens in your agent's chat.

### Set up Aiven tools manually

Set up one or both of the following tools, depending on what your
AI coding agent supports:

- **If your agent supports MCP:**
  [Connect to the Aiven MCP server](/docs/tools/mcp-server) to manage
  Aiven resources, work with data, and search Aiven documentation.
- **If your agent can run shell commands:**
  [Install and authenticate the Aiven CLI](/docs/tools/cli) to manage
  Aiven resources.

### Verify your setup

If you've claimed a project, authenticate with the Aiven account
you used to [claim it](/docs/ai-features/claimable-postgresql#claim-your-project).

If your agent hasn't already listed your Aiven projects, enter the
following prompt:

```text
List my Aiven projects.
```

Verify that your agent lists the projects you can access.
If you've claimed a project, check that it appears in the list.

If the request fails, see
[Troubleshoot Aiven MCP](/docs/tools/mcp-server/troubleshooting)
or [Authenticate with the Aiven CLI](/docs/tools/cli#authenticate-with-the-aiven-cli),
depending on which tool your agent uses.

## Start building

If you've claimed a project and Aiven powered off the service,
[power it on](/docs/ai-features/claimable-postgresql#power-on-your-service)
before you connect to the database.

After you connect your agent to Aiven, try the following prompts:

```text
List the PostgreSQL services in my Aiven projects and
show their status.
```

```text
Help me connect my application to an existing Aiven
for PostgreSQL service.
```

```text
Review the recent logs for my PostgreSQL service and
explain any connection errors.
```

Available operations depend on the tools you configure, your
Aiven permissions, and your organization's access policies.

For supported operations, see
[Aiven MCP tools](/docs/tools/mcp-server/available-tools) and the
[Aiven CLI](/docs/tools/cli) documentation.

For more examples, see
[Aiven MCP example prompts](/docs/tools/mcp-server/example-prompts).

<RelatedPages/>

- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql)
- [Aiven plugin for AI coding agents](/docs/ai-features/aiven-plugin)
- [Aiven MCP server](/docs/tools/mcp-server)
- [Aiven CLI](/docs/tools/cli)
