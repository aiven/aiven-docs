---
title: Build with AI agents
description: Use your AI coding agent to create a PostgreSQL database on Aiven
  without signing up, or connect it to your Aiven account to manage services.
keywords:
  - AI coding agent
  - AI agents
  - Aiven MCP server
  - Aiven CLI
  - agent setup
  - PostgreSQL without signing up
---

import RelatedPages from "@site/src/components/RelatedPages";

Use natural language prompts in your AI coding agent to create databases, manage Aiven services, and build applications.

- **Get started without signing up:** [Create a PostgreSQL database](/docs/ai-features/claimable-postgresql).
- **Connect your agent to Aiven:** [Set up your agent](#set-up-aiven-using-your-ai-agent)
  to create and manage services in your Aiven projects, including projects you've claimed.

## Set up Aiven using your AI agent

Your AI coding agent can install the Aiven CLI and configure the Aiven MCP server for you.

If your agent is already connected to your Aiven account,
[verify your setup](#verify-your-setup).

{/* TODO: Once https://aiven.io/prompts/agent-setup.md is live, test it in supported
    agents, including after a claim, before replacing the two documentation URLs. */}
{/* TODO: Reuse AgentSetupPrompt after PR #2281 merges if it can show only the agent prompt. */}

1. Paste the following prompt into your AI coding agent:

   ```text
   Install the Aiven CLI using https://aiven.io/docs/tools/cli.md.
   Connect this agent to the hosted Aiven MCP server using https://aiven.io/docs/tools/mcp-server.md.
   Tell me when I need to sign in.
   ```

   If your agent can't open either URL, install the CLI, or configure the
   MCP server, [complete the remaining steps manually](#set-up-aiven-manually).

1. When prompted, sign in to your Aiven account and authorize access.

   If you don't have an account, you can create one during setup.
   If you've already claimed a project, sign in with the account you
   used to claim it.

## Set up Aiven manually

Set up one or both tools, depending on what your agent supports:

- [Connect the Aiven MCP server](/docs/tools/mcp-server) if your agent supports
  the Model Context Protocol. Your agent can manage Aiven resources and work
  with data. The hosted server also supports documentation search.
- [Install and authenticate the Aiven CLI](/docs/tools/cli) if your agent can
  run shell commands.

## Verify your setup

To verify that your agent can access your Aiven resources, paste the
following prompt into your AI coding agent:

```text
List my Aiven projects.
```

Your agent returns the projects you have access to.

If you've recently claimed a project, verify that it appears in the list.

If the request fails, see
[Troubleshoot Aiven MCP](/docs/tools/mcp-server/troubleshooting)
or [Authenticate with the Aiven CLI](/docs/tools/cli#authenticate-with-the-aiven-cli),
depending on which tool your agent uses.

## Start building

After you connect your agent to Aiven, try these tasks with natural language prompts:

- Create a service or inspect its configuration.
- Connect an application to a database.
- Query a PostgreSQL table with the Aiven MCP server.
- Monitor service health or review logs to troubleshoot a problem.

For example prompts and the operations they use, see
[Aiven MCP example prompts](/docs/tools/mcp-server/example-prompts).

{/* TODO: Link to the Aiven plugin and skills guide when available. */}

<RelatedPages/>

- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)
- [Aiven CLI](/docs/tools/cli)
