---
title: Aiven plugin for AI coding agents
sidebar_label: Aiven plugin
description: >-
  Install the Aiven plugin to use Aiven MCP and agent skills to create
  and manage Aiven services from your AI coding agent.
keywords: [Aiven plugin, AI coding agent, agent skills, Aiven skills, MCP, Claude Code plugin, Cursor plugin, Codex plugin, ChatGPT plugin, Antigravity plugin, PostgreSQL, Postgres]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RelatedPages from "@site/src/components/RelatedPages";
import McpClientTabLabel from "@site/src/components/McpClientTabLabel";
import ClaudeCodeIcon from "@site/static/images/icons/claude-code.svg";
import CursorIcon from "@site/static/images/icons/cursor.svg";
import ChatGPTIcon from "@site/static/images/icons/chatgpt.svg";
import OtherClientIcon from "@site/static/images/icons/mcp-client-other.svg";

Use the Aiven plugin to create and manage Aiven services, connect applications to databases, and work with data from your AI coding agent.

The plugin includes the Aiven Model Context Protocol (MCP) server
and Aiven agent skills in a single installation.

If you don't have an Aiven account, your agent can
[create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql).

## What the plugin includes

The plugin provides the following tools and skills:

- **[Aiven MCP server](/docs/tools/mcp-server)**: Provides tools to
  create and manage Aiven services and work with data.
  For supported operations, see
  [Aiven MCP tools](/docs/tools/mcp-server/available-tools).
- **`aiven-getting-started` skill**: Guides your agent through
  connecting to your Aiven account and creating services.
  Without an account, your agent can create a claimable PostgreSQL
  project. Creating other service types requires an account.
- **`aiven-postgresql` skill**: Guides your agent through common
  Aiven for PostgreSQL® tasks, including the following:
  - Create PostgreSQL services
  - Connect applications to PostgreSQL using TLS
  - Run schema migrations using your project's migration tool
  - Query data and investigate slow queries
  - Enable extensions, such as `pgvector`
  - Upgrade services from the Free plan to a paid plan

:::important[Permissions and security]
The Aiven MCP server included in the plugin provides read and write
access, subject to your Aiven user permissions and organization policies.
Your agent can create, modify, and delete supported resources and data.
Resources your agent creates may incur charges.

To restrict MCP access, configure the Aiven MCP server manually with
[read-only mode](/docs/tools/mcp-server#read-only-mode) or
[service scopes](/docs/tools/mcp-server#limit-tool-access).

These restrictions apply only to MCP access. If your agent also uses
the Aiven CLI or a direct database connection, those connections have
their own permissions.
:::

The skills instruct your agent to save connection strings, passwords, and
certificates in local files excluded from version control, and to keep them
out of the chat.

## Prerequisites

To install the plugin, you need one of the following AI coding agents:

- Claude Code
- Cursor
- ChatGPT
- Codex
- Antigravity

To authenticate with the Aiven MCP server, you also need:

- An [Aiven account](https://console.aiven.io/signup).
- MCP connections enabled for your organization.

For more information, see the
[Aiven MCP prerequisites](/docs/tools/mcp-server#prerequisites).

If your agent doesn't support the Aiven plugin, you can
[install agent skills separately](#install-agent-skills-separately).

## Install the plugin

Select your AI coding agent to view the installation instructions.

{/* TODO: Verify whether each supported client allows plugin installation
   and access to the bundled skills without authenticating with Aiven MCP.
   If supported, document how users can skip authentication and use the
   claimable PostgreSQL workflow. */}

<Tabs groupId="client">
<TabItem value="claude-code" label={<McpClientTabLabel icon={ClaudeCodeIcon} label="Claude Code" />} default>

To install the plugin from the official Anthropic marketplace, run
the following command in Claude Code:

```text
/plugin install aiven@claude-plugins-official
```

Alternatively, to install the plugin from the Aiven plugin marketplace:

1. In Claude Code, add the Aiven plugin marketplace:

   ```text
   /plugin marketplace add aiven/aiven-ai-plugins
   ```

1. Install the plugin:

   ```text
   /plugin install aiven@aiven-ai-plugins
   ```

To connect your Aiven account to Claude Code:

1. Run `/mcp`.
1. Select **aiven**.
1. Sign in to Aiven in your browser.

For more information, see the
[Claude Code plugin documentation](https://code.claude.com/docs/en/plugins).

</TabItem>
{/* TODO: Replace this tab with the Cursor Marketplace installation
   procedure when the plugin is listed there. */}
<TabItem value="cursor" label={<McpClientTabLabel icon={CursorIcon} label="Cursor" />}>

Until the plugin is listed in the Cursor Marketplace, install it from
the GitHub repository.

1. Open a terminal.
1. Clone the repository and copy it into Cursor's local plugins folder:

   ```bash
   git clone https://github.com/aiven/aiven-ai-plugins
   mkdir -p ~/.cursor/plugins/local
   rsync -a --exclude .git --exclude tools aiven-ai-plugins/ ~/.cursor/plugins/local/aiven/
   ```

   Copy the files instead of creating a symbolic link. Cursor doesn't
   load plugins from symbolic links to other directories.

1. In Cursor, open the Command Palette and run **Developer: Reload Window**.

To connect your Aiven account to Cursor:

1. Open **Customize**.
1. Click **Aiven**.
1. Sign in to the **aiven** MCP server.

</TabItem>
<TabItem value="chatgpt-codex" label={<McpClientTabLabel icon={ChatGPTIcon} label="ChatGPT and Codex" />}>

ChatGPT and Codex share a plugin directory.

To install the plugin in ChatGPT:

1. Open the
   [Aiven plugin in the ChatGPT Plugins Directory](https://chatgpt.com/plugins/plugin_asdk_app_6a3004c9cc2481918ff93adfd94559eb).
1. Click **Install plugin**.

To connect your Aiven account to ChatGPT:

1. Click **Connect Aiven**.
1. In the **Organization** list, select your organization.
1. Review the requested permissions and click **Authorize ChatGPT**.
1. Click **Try in chat**.

{/* TODO: Confirm that Try in chat appears after Authorize ChatGPT
   in the current ChatGPT plugin flow. The Aiven MCP docs include
   this step. Confirm whether the bundled skills are available
   without connecting an Aiven account. The listing shows both
   skills but not their versions. */}

To install the plugin in Codex using the Codex CLI:

1. Open a terminal.
1. Add the Aiven plugin marketplace:

   ```bash
   codex plugin marketplace add aiven/aiven-ai-plugins
   ```

1. Install the plugin:

   ```bash
   codex plugin add aiven@aiven
   ```

To connect your Aiven account to Codex, sign in when prompted.

{/* TODO: Verify direct installation from the Plugins Directory in
   Codex and the authentication recovery procedure. */}

For custom MCP configuration without the plugin, see
[Aiven MCP server](/docs/tools/mcp-server).

</TabItem>
<TabItem value="antigravity" label={<McpClientTabLabel icon={OtherClientIcon} label="Antigravity" />}>

To install the plugin using the Antigravity CLI:

1. Open a terminal.
1. Install the plugin:

   ```bash
   agy plugin install https://github.com/aiven/aiven-ai-plugins
   ```

To connect your Aiven account to Antigravity, sign in when prompted.

{/* TODO: Verify the authentication procedure when the browser
   does not open automatically. */}

</TabItem>
</Tabs>

## Start using the plugin

In your AI coding agent, enter the following prompt:

```text
Help me get started with Aiven.
```

Your agent checks whether it has access to your Aiven account and
guides you through the next steps.

If you connected your Aiven account, verify access with the following
prompt:

```text
List my Aiven projects.
```

Verify that your agent lists the projects you can access.

If you don't have an Aiven account, see
[Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql).

{/* TODO: Verify whether each supported client provides a way to
   confirm that the Aiven skills are available independently of
   MCP authentication. */}

## Install agent skills separately

To use Aiven agent skills without the plugin, install them using the
[skills CLI](https://skills.sh). You need Node.js and npm to run the
following command:

```bash
npx skills add aiven/aiven-ai-plugins
```

Follow the prompts to select the skills and AI coding agents.

For authenticated service management, the skills use the Aiven MCP
server or the Aiven CLI. For PostgreSQL database operations, they
can also use a direct database connection.

The `aiven-getting-started` skill can create a claimable PostgreSQL
project through the Aiven API without an Aiven account, the Aiven
MCP server, or the Aiven CLI. Your agent must be able to make HTTP
requests.

To use the Aiven MCP server without the plugin, see
[Set up Aiven MCP](/docs/tools/mcp-server#configure-aiven-mcp).
To install and authenticate the Aiven CLI, see
[Aiven CLI](/docs/tools/cli).

## Update the plugin or skills

The update procedure depends on your AI coding agent and how you
installed the plugin or skills.

<Tabs groupId="installation-method">
<TabItem value="claude-code" label="Claude Code" default>

Claude Code automatically updates plugins installed from the official
marketplace by default.

To manually update the Aiven plugin:

1. Run `/plugin`.
1. On the **Installed** tab, select the Aiven plugin.
1. Select **Update now**.

For more information, see the
[Claude Code plugin update documentation](https://code.claude.com/docs/en/plugins/install#keep-plugins-updated).

</TabItem>
<TabItem value="skills-cli" label="Skills CLI">

To update all skills installed using the skills CLI, run:

```bash
npx skills update
```

</TabItem>
</Tabs>

{/* TODO: Verify and document the plugin update procedures for
   Cursor, ChatGPT, Codex, and Antigravity. For Cursor, the
   aiven-ai-plugins README says to pull the cloned repository, run the
   same rsync command again, and reload the window.

   The aiven-ai-plugins README suggests running the installation
   command again for Codex and Antigravity. Verify that this updates
   an existing installation before documenting the procedure.

   Test the Claude Code manual update procedure for both the official
   marketplace and the Aiven plugin marketplace. */}

<RelatedPages/>

- [Build with AI agents](/docs/ai-features/agent-setup)
- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)
- [Aiven CLI](/docs/tools/cli)
- [aiven-ai-plugins repository](https://github.com/aiven/aiven-ai-plugins) on GitHub
