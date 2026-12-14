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
---

import RelatedPages from "@site/src/components/RelatedPages";

Use your AI coding agent to create databases, manage Aiven services, and build applications using natural language prompts.

- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql):
  Build and test applications with Aiven for PostgreSQL without an Aiven account.
- [Connect your AI coding agent to Aiven](#connect-your-ai-coding-agent-to-aiven):
  Create and manage services in your Aiven projects.

## Connect your AI coding agent to Aiven

The Aiven CLI and the hosted Aiven MCP server give your AI coding
agent access to your Aiven resources. You can ask your agent to
set up these tools for you, or use the
[Aiven plugin](/docs/ai-features/aiven-plugin)
to install Aiven MCP and Aiven agent skills together.

The plugin doesn't install the Aiven CLI.

If your agent is already connected to Aiven,
[verify your setup](#verify-your-setup).

### Prerequisites

- An [Aiven account](https://console.aiven.io/signup).
- To use the hosted Aiven MCP server, MCP connections enabled for your
  organization. See the
  [Aiven MCP prerequisites](/docs/tools/mcp-server#prerequisites).

### Set up access with your agent

{/* TODO: Once https://aiven.io/prompts/agent-setup.md is live, test it in supported
   agents, including after a claim, before replacing the two documentation URLs. */}
{/* TODO: Reuse AgentSetupPrompt after PR #2281 merges if it can show only the agent prompt. */}

1. In your AI coding agent, enter the following prompt:

   ```text
   Set up access to my Aiven account.

   If you can run shell commands, install and authenticate the Aiven CLI
   using https://aiven.io/docs/tools/cli.md.

   If you support MCP, configure the hosted Aiven MCP server
   using https://aiven.io/docs/tools/mcp-server.md.

   Reuse any existing authenticated Aiven tools.
   Tell me when I need to sign in or complete a step manually.
   Don't ask me to share passwords or authentication tokens in the chat.
   ```

   If your agent can't complete the setup,
   [set up the Aiven tools manually](#set-up-aiven-tools-manually).

1. Follow your agent's instructions to authenticate with Aiven:

   - **Aiven MCP server:** Sign in to Aiven in your browser and
     authorize access when prompted.
   - **Aiven CLI:** Follow the
     [CLI authentication instructions](/docs/tools/cli#authenticate-with-the-aiven-cli)
     to authenticate in your terminal.

   Don't share passwords or authentication tokens in your agent's chat.

   If you created your database without signing up, sign in with the
   Aiven account you used to
   [claim the project](/docs/ai-features/claimable-postgresql#claim-your-project).
   If Aiven powered off the service,
   [power it on](/docs/ai-features/claimable-postgresql#continue-with-your-claimed-project).

### Set up Aiven tools manually

Set up one or both of the following tools, depending on what your
AI coding agent supports:

- **Agent supports MCP:**
  [Connect to the Aiven MCP server](/docs/tools/mcp-server) to manage
  Aiven resources and work with data. The hosted MCP server also
  supports documentation search.
- **Agent can run shell commands:**
  [Install and authenticate the Aiven CLI](/docs/tools/cli) to manage
  Aiven resources.

## Verify your setup

To verify that your agent can access your Aiven projects, enter
the following prompt in your AI coding agent:

```text
List my Aiven projects.
```

Your agent lists the projects that your account has access to.
If you've claimed a project, check that it appears in the list.

If the request fails, see
[Troubleshoot Aiven MCP](/docs/tools/mcp-server/troubleshooting)
or [Authenticate with the Aiven CLI](/docs/tools/cli#authenticate-with-the-aiven-cli),
depending on which tool your agent uses.

## Start building

After you connect your AI coding agent to Aiven, use natural language
prompts to perform tasks such as:

- Create an Aiven service.
- Inspect service status and configuration.
- Connect an application to a database.
- Review service logs to troubleshoot issues.

Available operations depend on the tools you configure, your
Aiven permissions, and your organization's access policies.

For Aiven MCP, you can also restrict access using
[read-only mode](/docs/tools/mcp-server#read-only-mode) and
[service scopes](/docs/tools/mcp-server#limit-tool-access).

For supported operations, see
[Aiven MCP tools](/docs/tools/mcp-server/available-tools) and the
[Aiven CLI](/docs/tools/cli) documentation.

For example prompts, see
[Aiven MCP example prompts](/docs/tools/mcp-server/example-prompts).

<RelatedPages/>

- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)
- [Aiven CLI](/docs/tools/cli)
