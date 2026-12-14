---
title: Aiven plugin for AI coding agents
sidebar_label: Aiven plugin
description: >-
  Install the Aiven plugin to use Aiven MCP and agent skills to create
  and manage Aiven services from your AI coding agent.
keywords: [Aiven plugin, AI coding agent, agent skills, Aiven skills, MCP, Claude Code plugin, Codex plugin, ChatGPT plugin, Antigravity plugin, PostgreSQL, Postgres]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RelatedPages from "@site/src/components/RelatedPages";
import McpClientTabLabel from "@site/src/components/McpClientTabLabel";
import ClaudeCodeIcon from "@site/static/images/icons/claude-code.svg";
import ChatGPTIcon from "@site/static/images/icons/chatgpt.svg";
import OtherClientIcon from "@site/static/images/icons/mcp-client-other.svg";

The Aiven plugin bundles the Aiven MCP server and Aiven agent skills
in a single installation. Use the plugin to create and manage Aiven
services, connect applications to databases, and work with data
directly from your AI coding agent.

For example, your agent can create an Aiven for PostgreSQL® service,
connect your application to the database, and run database migrations.

If you don't have an Aiven account, your agent can
[create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql).

The plugin source code is available in the
[aiven-ai-plugins repository](https://github.com/aiven/aiven-ai-plugins)
on GitHub.

## What the plugin includes

- **[Aiven MCP server](/docs/tools/mcp-server)**: Provides tools to
  create and manage Aiven services and work with data.
  For the available tools, see
  [Aiven MCP tools](/docs/tools/mcp-server/available-tools).
- **`aiven-getting-started` skill**: Guides your agent through
  connecting to your Aiven account and creating services. If you
  don't have an account, your agent can create a claimable project:
  a temporary PostgreSQL project that you claim to keep. Creating
  other service types requires an Aiven account.
- **`aiven-postgresql` skill**: Guides your agent through the following tasks:
  - Create PostgreSQL services
  - Connect applications using TLS and save connection details to `.env`
  - Run schema migrations with your project's migration tool
  - Query data and inspect slow queries
  - Enable extensions, such as pgvector
  - Upgrade services from the free plan to a paid plan

The skills write connection strings, passwords, and certificates to files
listed in `.gitignore`, not to the chat.

## Prerequisites

- To install the plugin, one of the following AI coding agents:
  Claude Code, ChatGPT, Codex, or Antigravity. To use the skills
  with other agents, see
  [Install agent skills separately](#install-agent-skills-separately).
- To connect Aiven MCP, an [Aiven account](https://console.aiven.io/signup)
  with MCP connections enabled for your organization.
  See the [Aiven MCP prerequisites](/docs/tools/mcp-server#prerequisites).

You don't need an Aiven account to install the plugin or create a
claimable PostgreSQL project.

## Install the plugin

Each tab also shows how to connect your Aiven account to the plugin.
If you don't have an account, skip that step and
[create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql).

{/* TODO: Confirm that users can skip MCP authentication and still create
   a claimable PostgreSQL project in every supported plugin client. */}

<Tabs groupId="client">
<TabItem value="claude-code" label={<McpClientTabLabel icon={ClaudeCodeIcon} label="Claude Code" />} default>

To install the plugin in Claude Code:

1. Add the Aiven plugin marketplace:

   ```text
   /plugin marketplace add aiven/aiven-ai-plugins
   ```

1. Install the plugin:

   ```text
   /plugin install aiven@aiven-ai-plugins
   ```

To connect your Aiven account:

1. Run `/mcp`.
1. Choose the Aiven MCP server.
1. Sign in to Aiven in your browser.

For more information, see the
[Claude Code plugin documentation](https://code.claude.com/docs/en/plugins).

</TabItem>
{/* TODO: Restore the Cursor tab when the plugin is listed in the
Cursor Marketplace. Also:
- Restore Cursor in the prerequisites, description, keywords, and the
  ai-features.md table.
- Restore the import:
  import CursorIcon from "@site/static/images/icons/cursor.svg";
- Replace the hidden steps with the Marketplace installation procedure.
  The hidden steps follow the "Local development" section of the
  aiven-ai-plugins README.

<TabItem value="cursor" label={<McpClientTabLabel icon={CursorIcon} label="Cursor" />}>

The plugin isn't listed in the Cursor Marketplace yet. Until it is,
load the plugin from the GitHub repository.

To install the plugin in Cursor:

1. Open a terminal.
1. Clone the repository:

   ```bash
   git clone https://github.com/aiven/aiven-ai-plugins
   ```

1. In Cursor, open the `aiven-ai-plugins` directory. Cursor detects the
   `.cursor-plugin` directory and loads the Aiven MCP server.
1. Go to **Plugins** and confirm the Aiven plugin appears as **Imported**.

To connect your Aiven account:

1. Go to **Settings** > **Tools & MCP**.
1. Enable the **aiven** plugin MCP server.
1. Click **Connect** and sign in to Aiven in your browser.

</TabItem>
*/}
<TabItem value="chatgpt-codex" label={<McpClientTabLabel icon={ChatGPTIcon} label="ChatGPT and Codex" />}>

ChatGPT and Codex share a plugin directory.

To install the plugin using the Codex CLI:

1. Open a terminal.
1. Add the Aiven plugin marketplace:

   ```bash
   codex plugin marketplace add aiven/aiven-ai-plugins
   ```

1. Install the plugin:

   ```bash
   codex plugin add aiven@aiven
   ```

You can also access the marketplace from the Plugins Directory in
Codex or in Work mode in the ChatGPT desktop app.

To connect your Aiven account, sign in when prompted. If you're not
prompted, open the Aiven plugin in the Plugins Directory and connect
your account.

</TabItem>
<TabItem value="antigravity" label={<McpClientTabLabel icon={OtherClientIcon} label="Antigravity" />}>

To install the plugin using the Antigravity CLI:

1. Open a terminal.
1. Install the plugin:

   ```bash
   agy plugin install https://github.com/aiven/aiven-ai-plugins
   ```

To connect your Aiven account, sign in to Aiven in your browser.
If the browser doesn't open, find the Aiven plugin under
**Customizations** and sign in from there.

</TabItem>
</Tabs>

## Start using the plugin

After installing the plugin, enter the following prompt in your
AI coding agent:

```text
Help me get started with Aiven.
```

Your agent checks whether it has access to your Aiven account and
guides you through connecting your account if needed.

If you have an Aiven account, verify the connection
with the following prompt:

```text
List my Aiven projects.
```

Your agent lists the projects that you have access to.

If you don't have an Aiven account, ask your agent to create
a claimable PostgreSQL project:

```text
Create a PostgreSQL database on Aiven without signing up.
```

For more information, see
[Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql).

## Install agent skills separately

If you want to use Aiven agent skills without installing the plugin,
for example in an agent that doesn't support plugins,
install them using the [skills CLI](https://skills.sh).

Run the following command:

```bash
npx skills add aiven/aiven-ai-plugins
```

Follow the prompts to choose the skills and AI coding agents.

The skills can use the Aiven MCP server or Aiven CLI to create and
manage services. For PostgreSQL operations, the skills can also use
a direct database connection.

If you don't have an Aiven account, the `aiven-getting-started` skill
can create a claimable PostgreSQL project without Aiven MCP or
the Aiven CLI.

To configure Aiven MCP or the Aiven CLI separately, see
[Build with AI agents](/docs/ai-features/agent-setup).

## Update the plugin or skills

The update procedure depends on how you installed the plugin
or skills.

<Tabs groupId="installation-method">
<TabItem value="claude-code" label="Claude Code" default>

1. Update the Aiven plugin marketplace:

   ```text
   /plugin marketplace update aiven-ai-plugins
   ```

1. Run `/plugin` and update the installed Aiven plugin.

</TabItem>
<TabItem value="skills-cli" label="Skills CLI">

If you installed the skills using the skills CLI, run:

```bash
npx skills update
```

</TabItem>
</Tabs>

{/* TODO: Confirm and document the plugin update procedures for
Cursor, ChatGPT, Codex, and Antigravity. */}

<RelatedPages/>

- [Build with AI agents](/docs/ai-features/agent-setup)
- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)
- [Aiven MCP tools](/docs/tools/mcp-server/available-tools)
- [Aiven CLI](/docs/tools/cli)
- [AI on Aiven](/docs/ai-features)
